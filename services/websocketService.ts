import { Client, StompSubscription } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

class WebSocketService {
  private client: Client | null = null;
  private subscriptions: Map<string, StompSubscription> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;

  connect(onConnected?: () => void, onError?: (error: any) => void) {
    if (this.client?.connected) {
      if (import.meta.env.DEV) console.log('WebSocket ya está conectado');
      return;
    }

    this.client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      debug: (str) => {
        if (import.meta.env.DEV) console.log('STOMP Debug:', str);
      },
      reconnectDelay: this.reconnectDelay,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        if (import.meta.env.DEV) console.log('WebSocket conectado exitosamente');
        this.reconnectAttempts = 0;
        if (onConnected) onConnected();
      },
      onStompError: (frame) => {
        console.error('Error STOMP:', frame);
        if (onError) onError(frame);
      },
      onWebSocketClose: () => {
        if (import.meta.env.DEV) console.log('WebSocket desconectado');
        this.attemptReconnect(onConnected, onError);
      },
    });

    this.client.activate();
  }

  private attemptReconnect(onConnected?: () => void, onError?: (error: any) => void) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      if (import.meta.env.DEV) console.log(`Intento de reconexión ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
      setTimeout(() => {
        this.connect(onConnected, onError);
      }, this.reconnectDelay);
    } else {
      console.error('Máximo de intentos de reconexión alcanzado');
    }
  }

  subscribeToNewOrders(callback: (order: any) => void): () => void {
    if (!this.client?.connected) {
      console.error('WebSocket no está conectado');
      return () => {};
    }

    const subscription = this.client.subscribe('/topic/pedidos', (message) => {
      try {
        const order = JSON.parse(message.body);
        if (import.meta.env.DEV) console.log('Nuevo pedido recibido:', order);
        callback(order);
      } catch (error) {
        console.error('Error al parsear mensaje de nuevo pedido:', error);
      }
    });

    this.subscriptions.set('newOrders', subscription);

    return () => {
      subscription.unsubscribe();
      this.subscriptions.delete('newOrders');
    };
  }

  subscribeToOrderStatusUpdates(callback: (order: any) => void): () => void {
    if (!this.client?.connected) {
      console.error('WebSocket no está conectado');
      return () => {};
    }

    const subscription = this.client.subscribe('/topic/pedidos/estado', (message) => {
      try {
        const order = JSON.parse(message.body);
        if (import.meta.env.DEV) console.log('Estado de pedido actualizado:', order);
        callback(order);
      } catch (error) {
        console.error('Error al parsear mensaje de actualización de estado:', error);
      }
    });

    this.subscriptions.set('orderStatus', subscription);

    return () => {
      subscription.unsubscribe();
      this.subscriptions.delete('orderStatus');
    };
  }

  disconnect() {
    if (this.client) {
      this.subscriptions.forEach((subscription) => {
        subscription.unsubscribe();
      });
      this.subscriptions.clear();
      this.client.deactivate();
      this.client = null;
      if (import.meta.env.DEV) console.log('WebSocket desconectado manualmente');
    }
  }

  isConnected(): boolean {
    return this.client?.connected || false;
  }
}

export const websocketService = new WebSocketService();
