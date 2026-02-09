import apiClient from '@/lib/api';
import { ApiResponse } from '@/lib/types';

export interface EstadisticasGenerales {
  totalPedidos: number;
  pedidosPendientes: number;
  pedidosEnPreparacion: number;
  pedidosEntregados: number;
  pedidosCancelados: number;
  ingresoTotal: number;
  ticketPromedio: number;
  totalClientes: number;
  totalProductos: number;
}

export interface ProductoMasVendido {
  nombre: string;
  cantidad: number;
  ingresos: number;
}

export interface VentasPorPeriodo {
  periodo: string;
  ventas: number;
  pedidos: number;
}

export interface VentasPorFormaPago {
  formaPago: string;
  cantidad: number;
  porcentaje: number;
}

export interface VentasPorEstado {
  estado: string;
  cantidad: number;
  porcentaje: number;
}

const reportesService = {
  async getEstadisticasGenerales(fechaInicio?: string, fechaFin?: string): Promise<EstadisticasGenerales> {
    try {
      const params: any = {};
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<EstadisticasGenerales> = await apiClient.get('/reportes/estadisticas-generales', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener estadísticas generales:', error);
      throw error;
    }
  },

  async getProductosMasVendidos(limite: number = 10, fechaInicio?: string, fechaFin?: string): Promise<ProductoMasVendido[]> {
    try {
      const params: any = { limite };
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<ProductoMasVendido[]> = await apiClient.get('/reportes/productos-mas-vendidos', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener productos más vendidos:', error);
      throw error;
    }
  },

  async getVentasPorDia(fechaInicio?: string, fechaFin?: string): Promise<VentasPorPeriodo[]> {
    try {
      const params: any = {};
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<VentasPorPeriodo[]> = await apiClient.get('/reportes/ventas-por-dia', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener ventas por día:', error);
      throw error;
    }
  },

  async getVentasPorMes(fechaInicio?: string, fechaFin?: string): Promise<VentasPorPeriodo[]> {
    try {
      const params: any = {};
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<VentasPorPeriodo[]> = await apiClient.get('/reportes/ventas-por-mes', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener ventas por mes:', error);
      throw error;
    }
  },

  async getVentasPorFormaPago(fechaInicio?: string, fechaFin?: string): Promise<VentasPorFormaPago[]> {
    try {
      const params: any = {};
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<VentasPorFormaPago[]> = await apiClient.get('/reportes/ventas-por-forma-pago', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener ventas por forma de pago:', error);
      throw error;
    }
  },

  async getVentasPorEstado(fechaInicio?: string, fechaFin?: string): Promise<VentasPorEstado[]> {
    try {
      const params: any = {};
      if (fechaInicio) params.fechaInicio = fechaInicio;
      if (fechaFin) params.fechaFin = fechaFin;

      const response: ApiResponse<VentasPorEstado[]> = await apiClient.get('/reportes/ventas-por-estado', { params });
      return response.datos;
    } catch (error) {
      console.error('Error al obtener ventas por estado:', error);
      throw error;
    }
  },
};

export default reportesService;
