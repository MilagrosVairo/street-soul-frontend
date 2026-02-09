import apiClient from '@/lib/api';
import { Burger, ApiResponse } from '@/lib/types';

export const burgerService = {
  async getAllBurgers(): Promise<Burger[]> {
    try {
      const response: ApiResponse<Burger[]> = await apiClient.get('/platos');
      return response.datos;
    } catch (error) {
      console.error('Error fetching burgers:', error);
      throw error;
    }
  },

  async getBurgerById(id: number): Promise<Burger> {
    try {
      const response: ApiResponse<Burger> = await apiClient.get(`/platos/${id}`);
      return response.datos;
    } catch (error) {
      console.error('Error fetching burger:', error);
      throw error;
    }
  },

  async getBurgersByCategory(categoryName: string, page: number = 0, size: number = 10) {
    try {
      const response: ApiResponse<any> = await apiClient.get(
        `/platos/categoria/${categoryName}/paginado?page=${page}&size=${size}`
      );
      return response.datos;
    } catch (error) {
      console.error('Error fetching burgers by category:', error);
      throw error;
    }
  }
};
