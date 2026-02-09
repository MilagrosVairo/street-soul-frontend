import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/services/orderService';
import { websocketService } from '@/services/websocketService';
import { Order } from '@/lib/types';
import { Package, Clock, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error loading orders:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();

    // Conectar WebSocket para recibir actualizaciones de estado
    websocketService.connect(
      () => {
        console.log('Cliente conectado a WebSocket');
        
        // Suscribirse a cambios de estado
        const unsubscribeStatus = websocketService.subscribeToOrderStatusUpdates((updatedOrder) => {
          console.log('Estado actualizado:', updatedOrder);
          
          // Solo actualizar si el pedido pertenece al usuario actual
          setOrders((prevOrders) => {
            const orderExists = prevOrders.some(order => order.id === updatedOrder.id);
            if (orderExists) {
              // Mostrar notificación al cliente
              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('Estado de Pedido Actualizado', {
                  body: `Tu pedido #${updatedOrder.id} ahora está: ${getStatusText(updatedOrder.estado)}`,
                  icon: '/favicon.ico'
                });
              }
              
              return prevOrders.map((order) =>
                order.id === updatedOrder.id ? updatedOrder : order
              );
            }
            return prevOrders;
          });
        });

        return () => {
          unsubscribeStatus();
        };
      },
      (error) => {
        console.error('Error conectando WebSocket:', error);
      }
    );

    // Solicitar permiso para notificaciones
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      websocketService.disconnect();
    };
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return <Clock className="text-yellow-500" size={20} />;
      case 'EN_PREPARACION':
        return <Clock className="text-blue-500" size={20} />;
      case 'EN_CAMINO':
        return <Package className="text-purple-500" size={20} />;
      case 'ENTREGADO':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'CANCELADO':
        return <XCircle className="text-red-500" size={20} />;
      default:
        return <Package className="text-zinc-400" size={20} />;
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      'PENDIENTE': 'Pendiente',
      'EN_PREPARACION': 'En Preparación',
      'EN_CAMINO': 'En Camino',
      'ENTREGADO': 'Entregado',
      'CANCELADO': 'Cancelado'
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return 'text-yellow-600 bg-yellow-600/10';
      case 'EN_PREPARACION':
        return 'text-blue-600 bg-blue-600/10';
      case 'EN_CAMINO':
        return 'text-purple-600 bg-purple-600/10';
      case 'ENTREGADO':
        return 'text-green-600 bg-green-600/10';
      case 'CANCELADO':
        return 'text-red-600 bg-red-600/10';
      default:
        return 'text-zinc-600 bg-zinc-600/10';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 pt-32 pb-20">
        <div className="container max-w-4xl mx-auto px-6">
          <div className="text-center text-zinc-400">Cargando pedidos...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-32 pb-20">
      <div className="container max-w-4xl mx-auto px-6">
        {/* Botón volver */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="text-sm uppercase tracking-wider">Volver al inicio</span>
        </button>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3 uppercase tracking-tight">Mis Pedidos</h1>
          <p className="text-zinc-400">Historial de todos tus pedidos</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={64} className="mx-auto mb-4 text-zinc-700" />
            <h3 className="text-2xl font-bold text-white mb-2">No tienes pedidos aún</h3>
            <p className="text-zinc-400 mb-6">¡Realiza tu primer pedido ahora!</p>
            <button 
              onClick={() => navigate('/#menu')}
              className="bg-rose-600 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all"
            >
              Ver menú
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div 
                key={order.id}
                className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 hover:border-rose-600/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(order.estado)}
                    <div>
                      <h3 className="text-lg font-bold text-white">Pedido #{order.id}</h3>
                      <p className="text-sm text-zinc-400">
                        {new Date(order.fecha).toLocaleDateString('es-ES', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full ${getStatusColor(order.estado)}`}>
                    {getStatusText(order.estado)}
                  </span>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-zinc-300">
                        {item.cantidad}x {item.plato.nombre}
                      </span>
                      <span className="text-zinc-400">
                        ${((item.precioUnitario || item.precio) * item.cantidad).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 mt-4 pt-4 flex justify-between items-center">
                  <span className="text-zinc-400">Total:</span>
                  <span className="text-xl font-bold text-white">${order.total.toFixed(2)}</span>
                </div>

                {order.tiempoEstimado && order.estado === 'EN_PREPARACION' && (
                  <div className="mt-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                    <p className="text-sm text-yellow-500">
                      Tiempo estimado: {order.tiempoEstimado} minutos
                    </p>
                  </div>
                )}

                {order.motivoRechazo && (
                  <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    <p className="text-sm text-red-500">
                      Motivo del rechazo: {order.motivoRechazo}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
