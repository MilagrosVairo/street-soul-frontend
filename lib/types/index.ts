export interface Category {
  id: number;
  nombre: string;
  descripcion: string;
  comanda: 'PIZZERIA' | 'CHIVITERIA';
}

export interface Burger {
  id: number;
  nombre: string;
  descripcion: string;
  precioBase: number;
  precioTotal: number;
  imagen: string;
  visible: boolean;
  categorias: Category[];
}

export interface CartItem {
  plato: Burger;
  cantidad: number;
  precio: number;
  precioUnitario?: number;
  precioBase: number;
  notas?: string;
}

export interface Address {
  id?: number;
  nombre: string;
  calle: string;
  numero: string;
  esquina: string;
  especificaciones?: string;
  telefono?: string;
}

export interface Customer {
  id?: number;
  nombre: string;
  apellido?: string;
  email: string;
  telefono: string;
}

export interface Coupon {
  id: number;
  codigo: string;
  descuento: number;
  nombre: string;
  fecha: string;
  usado: boolean;
  categoria: number;
}

export interface ItemPedidoRequest {
  platoId: number;
  cantidad: number;
  precioUnitario: number;
  precioBase: number;
  notas?: string;
}

export interface OrderRequest {
  clienteId?: number;
  nombre?: string;
  telefono?: string;
  items: ItemPedidoRequest[];
  direccion?: Address;
  retiraLocal: boolean;
  formaPago: 'EFECTIVO' | 'TARJETA_DEBITO' | 'TARJETA_CREDITO' | 'TRANSFERENCIA';
  total: number;
  notas?: string;
}

export interface Order {
  id: number;
  fecha: string;
  estado: 'PENDIENTE' | 'EN_PREPARACION' | 'EN_CAMINO' | 'ENTREGADO' | 'CANCELADO';
  direccion?: Address;
  retiraLocal: boolean;
  formaPago: string;
  montoEfectivo?: number;
  total: number;
  notas?: string;
  items: CartItem[];
  cliente?: Customer;
  nombreCliente?: string;
  telefonoCliente?: string;
}

export interface ApiResponse<T> {
  resultado: 'EXITO' | 'ERROR_INTERNO' | 'NO_ENCONTRADO';
  mensaje: string;
  datos: T;
}
