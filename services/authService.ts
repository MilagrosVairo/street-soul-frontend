import apiClient from '@/lib/api';
import { saveAuthToken, clearAuth } from '@/lib/auth';
import { ApiResponse } from '@/lib/types';

interface JwtResponse {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  token: string;
  expiracion: number;
  newUser: boolean;
}

export const authService = {
  async loginWithGoogle(googleToken: string): Promise<JwtResponse> {
    try {
      const response: ApiResponse<JwtResponse> = await apiClient.post(
        '/usuarios/google-auth',
        { token: googleToken }
      );
      
      const jwtData = response.datos;
      saveAuthToken(jwtData.token);
      
      return jwtData;
    } catch (error) {
      console.error('Error logging in with Google:', error);
      throw error;
    }
  },

  async loginWithEmail(email: string, password: string): Promise<JwtResponse> {
    try {
      const response: ApiResponse<JwtResponse> = await apiClient.post(
        '/usuarios/login',
        { email, password }
      );
      
      const jwtData = response.datos;
      saveAuthToken(jwtData.token);
      
      return jwtData;
    } catch (error) {
      console.error('Error logging in with email:', error);
      throw error;
    }
  },

  async registerWithEmail(
    email: string, 
    nombre: string, 
    apellido: string, 
    telefono: string, 
    password: string
  ): Promise<JwtResponse> {
    try {
      const response: ApiResponse<JwtResponse> = await apiClient.post(
        '/usuarios/register',
        { email, nombre, apellido, telefono, password }
      );
      
      const jwtData = response.datos;
      saveAuthToken(jwtData.token);
      
      return jwtData;
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  },

  logout(): void {
    clearAuth();
    window.location.href = '/';
  }
};
