import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import reportesService, {
  EstadisticasGenerales,
  ProductoMasVendido,
  VentasPorPeriodo,
  VentasPorEstado,
  VentasPorFormaPago,
} from '../services/reportesService';

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];

const AdminReports = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [estadisticas, setEstadisticas] = useState<EstadisticasGenerales | null>(null);
  const [productosMasVendidos, setProductosMasVendidos] = useState<ProductoMasVendido[]>([]);
  const [ventasPorPeriodo, setVentasPorPeriodo] = useState<VentasPorPeriodo[]>([]);
  const [ventasPorEstado, setVentasPorEstado] = useState<VentasPorEstado[]>([]);
  const [ventasPorFormaPago, setVentasPorFormaPago] = useState<VentasPorFormaPago[]>([]);
  const [ventasPorMes, setVentasPorMes] = useState<VentasPorPeriodo[]>([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);

      // DATOS HARDCODEADOS PARA TESTING
      const stats: EstadisticasGenerales = {
        totalPedidos: 156,
        pedidosPendientes: 8,
        pedidosEnPreparacion: 12,
        pedidosEntregados: 128,
        pedidosCancelados: 8,
        ingresoTotal: 12450.50,
        ticketPromedio: 97.27,
        totalClientes: 89,
        totalProductos: 24
      };

      const productos: ProductoMasVendido[] = [
        { nombre: 'Soul Burger Clásica', cantidad: 45, ingresos: 2250 },
        { nombre: 'Bacon Inferno', cantidad: 38, ingresos: 2280 },
        { nombre: 'Veggie Soul', cantidad: 32, ingresos: 1760 }
      ];

      const ventas: VentasPorPeriodo[] = [
        { periodo: '2026-01-27', ventas: 1250, pedidos: 12 },
        { periodo: '2026-01-28', ventas: 1820, pedidos: 18 },
        { periodo: '2026-01-29', ventas: 2100, pedidos: 22 },
        { periodo: '2026-01-30', ventas: 1680, pedidos: 16 },
        { periodo: '2026-01-31', ventas: 2450, pedidos: 25 },
        { periodo: '2026-02-01', ventas: 2890, pedidos: 28 },
        { periodo: '2026-02-02', ventas: 1260, pedidos: 13 }
      ];

      const estados: VentasPorEstado[] = [
        { estado: 'ENTREGADO', cantidad: 128, porcentaje: 82.1 },
        { estado: 'EN_PREPARACION', cantidad: 12, porcentaje: 7.7 },
        { estado: 'PENDIENTE', cantidad: 8, porcentaje: 5.1 },
        { estado: 'CANCELADO', cantidad: 8, porcentaje: 5.1 }
      ];

      const formaPago: VentasPorFormaPago[] = [
        { formaPago: 'Tarjeta', cantidad: 92, porcentaje: 59.0 },
        { formaPago: 'Efectivo', cantidad: 48, porcentaje: 30.8 },
        { formaPago: 'Transferencia', cantidad: 16, porcentaje: 10.2 }
      ];

      const meses: VentasPorPeriodo[] = [
        { periodo: '2025-11', ventas: 8500, pedidos: 85 },
        { periodo: '2025-12', ventas: 11200, pedidos: 112 },
        { periodo: '2026-01', ventas: 12450, pedidos: 128 },
        { periodo: '2026-02', ventas: 4150, pedidos: 41 }
      ];

      // Descomentar para usar datos reales del backend
      /*
      const [stats, productos, ventas, estados, formaPago, meses] = await Promise.all([
        reportesService.getEstadisticasGenerales(),
        reportesService.getProductosMasVendidos(3),
        reportesService.getVentasPorDia(),
        reportesService.getVentasPorEstado(),
        reportesService.getVentasPorFormaPago(),
        reportesService.getVentasPorMes(),
      ]);
      */

      setEstadisticas(stats);
      setProductosMasVendidos(productos);
      setVentasPorPeriodo(ventas);
      setVentasPorEstado(estados);
      setVentasPorFormaPago(formaPago);
      setVentasPorMes(meses);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-rose-600"></div>
          <p className="text-zinc-400 text-sm">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Botón volver */}
        <button 
          onClick={() => navigate('/admin')}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="text-sm uppercase tracking-wider">Volver al Dashboard</span>
        </button>
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-title text-4xl tracking-tighter text-white">REPORTES Y</span>
            <span className="font-title text-4xl tracking-tighter text-rose-600">ESTADÍSTICAS</span>
          </div>
          <p className="text-zinc-400">Análisis detallado de ventas, productos y rendimiento del negocio</p>
        </div>

        {/* Estadísticas Generales */}
        {estadisticas && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Pedidos */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-1">Total Pedidos</p>
              <p className="text-white text-3xl font-bold">{estadisticas.totalPedidos}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Pendientes</span>
                  <span className="text-zinc-300">{estadisticas.pedidosPendientes}</span>
                </div>
                <div className="flex items-center justify-between text-xs mt-1">
                  <span className="text-zinc-500">En preparación</span>
                  <span className="text-zinc-300">{estadisticas.pedidosEnPreparacion}</span>
                </div>
              </div>
            </div>

            {/* Ingresos Totales */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-600/10 flex items-center justify-center group-hover:bg-green-600/20 transition-all">
                  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-1">Ingresos Totales</p>
              <p className="text-white text-3xl font-bold">${(estadisticas.ingresoTotal || 0).toFixed(2)}</p>
              <div className="mt-4 pt-4 border-t border-white/5">10
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Ticket Promedio</span>
                  <span className="text-green-400 font-medium">${(estadisticas.ticketPromedio || 0).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Pedidos Entregados */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center group-hover:bg-purple-600/20 transition-all">
                  <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-1">Pedidos Entregados</p>
              <p className="text-white text-3xl font-bold">{estadisticas.pedidosEntregados}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Cancelados</span>
                  <span className="text-rose-400">{estadisticas.pedidosCancelados}</span>
                </div>
              </div>
            </div>

            {/* Total Clientes */}
            <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-orange-600/10 flex items-center justify-center group-hover:bg-orange-600/20 transition-all">
                  <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-1">Total Clientes</p>
              <p className="text-white text-3xl font-bold">{estadisticas.totalClientes}</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500">Total Productos</span>
                  <span className="text-zinc-300">{estadisticas.totalProductos}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Productos Más Vendidos */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Top 3 Productos Más Vendidos</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={productosMasVendidos}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis 
                dataKey="nombre" 
                angle={-45} 
                textAnchor="end" 
                height={100} 
                stroke="#71717a"
                tick={{ fill: '#a1a1aa' }}
              />
              <YAxis yAxisId="left" stroke="#71717a" tick={{ fill: '#a1a1aa' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#71717a" tick={{ fill: '#a1a1aa' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#18181b', 
                  border: '1px solid #3f3f46',
                  borderRadius: '0.5rem',
                  color: '#fff'
                }}
              />
              <Legend wrapperStyle={{ color: '#a1a1aa' }} />
              <Bar yAxisId="left" dataKey="cantidad" fill="#f43f5e" name="Cantidad Vendida" radius={[8, 8, 0, 0]} />
              <Bar yAxisId="right" dataKey="ingresos" fill="#10b981" name="Ingresos ($)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Ventas por Día */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Ventas por Día</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ventasPorPeriodo}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis 
                  dataKey="periodo" 
                  angle={-45} 
                  textAnchor="end" 
                  height={80} 
                  stroke="#71717a"
                  tick={{ fill: '#a1a1aa' }}
                />
                <YAxis yAxisId="left" stroke="#71717a" tick={{ fill: '#a1a1aa' }} label={{ value: 'Pedidos', angle: -90, position: 'insideLeft', fill: '#a1a1aa' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#71717a" tick={{ fill: '#a1a1aa' }} label={{ value: 'Ventas ($)', angle: 90, position: 'insideRight', fill: '#a1a1aa' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '0.5rem',
                    color: '#fff'
                  }}
                />
                <Legend wrapperStyle={{ color: '#a1a1aa' }} />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="ventas" 
                  stroke="#f43f5e" 
                  strokeWidth={3} 
                  name="Ventas ($)"
                  dot={{ fill: '#f43f5e', r: 4 }}
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="pedidos" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  name="Pedidos"
                  dot={{ fill: '#3b82f6', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Ventas por Mes */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Ventas por Mes</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={ventasPorMes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis 
                  dataKey="periodo" 
                  stroke="#71717a"
                  tick={{ fill: '#a1a1aa' }}
                />
                <YAxis yAxisId="left" stroke="#71717a" tick={{ fill: '#a1a1aa' }} label={{ value: 'Pedidos', angle: -90, position: 'insideLeft', fill: '#a1a1aa' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#71717a" tick={{ fill: '#a1a1aa' }} label={{ value: 'Ventas ($)', angle: 90, position: 'insideRight', fill: '#a1a1aa' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '0.5rem',
                    color: '#fff'
                  }}
                />
                <Legend wrapperStyle={{ color: '#a1a1aa' }} />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="ventas" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  name="Ventas ($)"
                  dot={{ fill: '#10b981', r: 5 }}
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="pedidos" 
                  stroke="#f59e0b" 
                  strokeWidth={3} 
                  name="Pedidos"
                  dot={{ fill: '#f59e0b', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Ventas por Forma de Pago */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Ventas por Forma de Pago</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ventasPorFormaPago}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ formaPago, porcentaje }) => `${formaPago}: ${porcentaje.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="cantidad"
                >
                  {ventasPorFormaPago.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '0.5rem',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {ventasPorFormaPago.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-zinc-300">{item.formaPago}</span>
                  </div>
                  <span className="text-zinc-400">{item.cantidad} pedidos ({item.porcentaje.toFixed(1)}%)</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ventas por Estado */}
          <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Distribución por Estado de Pedidos</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ventasPorEstado} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis type="number" stroke="#71717a" tick={{ fill: '#a1a1aa' }} />
                <YAxis 
                  dataKey="estado" 
                  type="category" 
                  width={150} 
                  stroke="#71717a"
                  tick={{ fill: '#a1a1aa' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#18181b', 
                    border: '1px solid #3f3f46',
                    borderRadius: '0.5rem',
                    color: '#fff'
                  }}
                />
                <Legend wrapperStyle={{ color: '#a1a1aa' }} />
                <Bar dataKey="cantidad" fill="#8b5cf6" name="Cantidad" radius={[0, 8, 8, 0]}>
                  {ventasPorEstado.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
