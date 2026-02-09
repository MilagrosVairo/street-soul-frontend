import apiClient from '@/lib/api';
import { ApiResponse, Burger, Order } from '@/lib/types';

export const adminService = {
  async getAllProducts(): Promise<Burger[]> {
    const response: ApiResponse<Burger[]> = await apiClient.get('/platos/admin/all');
    return response.datos;
  },

  async getCategorias(): Promise<Array<{ id: number; nombre: string; descripcion: string }>> {
    const response: ApiResponse<Array<{ id: number; nombre: string; descripcion: string }>> = 
      await apiClient.get('/platos/categorias');
    return response.datos;
  },

  async createProduct(product: Omit<Burger, 'id'>): Promise<Burger> {
    const response: ApiResponse<Burger> = await apiClient.post('/platos', product);
    return response.datos;
  },

  async updateProduct(id: number, product: Partial<Burger>): Promise<Burger> {
    const response: ApiResponse<Burger> = await apiClient.put(`/platos/${id}`, product);
    return response.datos;
  },

  async deleteProduct(id: number): Promise<void> {
    const response: ApiResponse<void> = await apiClient.delete(`/platos/${id}`);
    return response.datos;
  },

  async softDeleteProduct(id: number): Promise<Burger> {
    const response: ApiResponse<Burger> = await apiClient.patch(`/platos/${id}/soft-delete`);
    return response.datos;
  },

  async getDeletedProducts(): Promise<Burger[]> {
    const response: ApiResponse<Burger[]> = await apiClient.get('/platos/papelera');
    return response.datos;
  },

  async restoreProduct(id: number): Promise<Burger> {
    const response: ApiResponse<Burger> = await apiClient.patch(`/platos/${id}/restaurar`);
    return response.datos;
  },

  async toggleProductVisibility(id: number): Promise<Burger> {
    const response: ApiResponse<Burger> = await apiClient.patch(`/platos/${id}/toggle-visibility`);
    return response.datos;
  },

  async getAllOrders(page: number = 0, size: number = 100): Promise<Order[]> {
    const response: ApiResponse<Order[]> = await apiClient.get(`/pedidos?page=${page}&size=${size}`);
    return response.datos;
  },

  async getOrderById(id: number): Promise<Order> {
    const response: ApiResponse<Order> = await apiClient.get(`/pedidos/${id}`);
    return response.datos;
  },

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const response: ApiResponse<Order> = await apiClient.patch(`/pedidos/${id}/estado`, { estado: status });
    return response.datos;
  },

  async softDeleteOrder(id: number): Promise<Order> {
    const response: ApiResponse<Order> = await apiClient.patch(`/pedidos/${id}/soft-delete`);
    return response.datos;
  },

  async getDeletedOrders(): Promise<Order[]> {
    const response: ApiResponse<Order[]> = await apiClient.get('/pedidos/papelera');
    return response.datos;
  },

  async restoreOrder(id: number): Promise<Order> {
    const response: ApiResponse<Order> = await apiClient.patch(`/pedidos/${id}/restaurar`);
    return response.datos;
  },

  async getDashboardStats(): Promise<any> {
    const response: ApiResponse<any> = await apiClient.get('/pedidos/stats');
    return response.datos;
  },
};
