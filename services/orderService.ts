import apiClient from '@/lib/api';
import { OrderRequest, Order, ApiResponse } from '@/lib/types';

export const orderService = {
  async createOrder(orderData: OrderRequest): Promise<Order> {
    try {
      const response: ApiResponse<Order> = await apiClient.post('/pedidos/crear', orderData);
      return response.datos;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  async getMyOrders(): Promise<Order[]> {
    try {
      const response: ApiResponse<Order[]> = await apiClient.get('/pedidos/mis-pedidos');
      return response.datos;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  async getOrderById(id: number): Promise<Order> {
    try {
      const response: ApiResponse<Order> = await apiClient.get(`/pedidos/${id}`);
      return response.datos;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  }
};
