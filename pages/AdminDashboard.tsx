import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, TrendingUp, Users, BarChart3 } from 'lucide-react';
import { adminService } from '@/services/adminService';

interface DashboardStats {
  totalOrders: number;
  totalProducts: number;
  totalRevenue: number;
  totalCustomers: number;
  recentOrders: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    recentOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Cargar productos y pedidos
      const [products, orders] = await Promise.all([
        adminService.getAllProducts(),
        adminService.getAllOrders(0, 100),
      ]);

      // Calcular estadísticas
      const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
      const uniqueCustomers = new Set(orders.map(o => o.cliente?.email)).size;
      const recentOrders = orders.filter(o => {
        const orderDate = new Date(o.fecha);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - orderDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 7;
      }).length;

      setStats({
        totalOrders: orders.length,
        totalProducts: products.length,
        totalRevenue,
        totalCustomers: uniqueCustomers,
        recentOrders,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Pedidos',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'rose',
      link: '/admin/pedidos',
    },
    {
      title: 'Productos',
      value: stats.totalProducts,
      icon: Package,
      color: 'blue',
      link: '/admin/productos',
    },
    {
      title: 'Ingresos Totales',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'green',
    },
    {
      title: 'Clientes',
      value: stats.totalCustomers,
      icon: Users,
      color: 'purple',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white text-xl">Cargando estadísticas...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-title text-4xl tracking-tighter text-white">PANEL DE</span>
            <span className="font-title text-4xl tracking-tighter text-rose-600">ADMINISTRACIÓN</span>
          </div>
          <p className="text-zinc-400">Gestiona productos, pedidos y visualiza estadísticas</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            const CardContent = (
              <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-${stat.color}-600/10`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
                <h3 className="text-zinc-400 text-sm mb-2">{stat.title}</h3>
                <p className="text-white text-3xl font-bold">{stat.value}</p>
              </div>
            );

            return stat.link ? (
              <Link key={stat.title} to={stat.link}>
                {CardContent}
              </Link>
            ) : (
              <div key={stat.title}>{CardContent}</div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-8">
          <h2 className="text-white text-2xl font-bold mb-6">Acciones Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/admin/productos"
              className="flex items-center gap-4 p-6 bg-zinc-800 rounded-xl border border-white/5 hover:border-rose-600 transition-all group"
            >
              <div className="p-3 rounded-xl bg-rose-600/10 group-hover:bg-rose-600 transition-all">
                <Package className="w-6 h-6 text-rose-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Gestionar Productos</h3>
                <p className="text-zinc-400 text-sm">Crear, editar o eliminar hamburguesas</p>
              </div>
            </Link>

            <Link
              to="/admin/pedidos"
              className="flex items-center gap-4 p-6 bg-zinc-800 rounded-xl border border-white/5 hover:border-rose-600 transition-all group"
            >
              <div className="p-3 rounded-xl bg-rose-600/10 group-hover:bg-rose-600 transition-all">
                <ShoppingBag className="w-6 h-6 text-rose-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Ver Pedidos</h3>
                <p className="text-zinc-400 text-sm">Administrar y actualizar estados de pedidos</p>
              </div>
            </Link>

            <Link
              to="/admin/reportes"
              className="flex items-center gap-4 p-6 bg-zinc-800 rounded-xl border border-white/5 hover:border-rose-600 transition-all group"
            >
              <div className="p-3 rounded-xl bg-rose-600/10 group-hover:bg-rose-600 transition-all">
                <BarChart3 className="w-6 h-6 text-rose-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Reportes y Estadísticas</h3>
                <p className="text-zinc-400 text-sm">Ver análisis de ventas y tendencias</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-zinc-900/50 border border-white/5 rounded-2xl p-8">
          <h2 className="text-white text-2xl font-bold mb-4">Actividad Reciente</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-400">Pedidos en los últimos 7 días</p>
              <p className="text-white text-4xl font-bold mt-2">{stats.recentOrders}</p>
            </div>
            <Link
              to="/admin/pedidos"
              className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors"
            >
              Ver Todos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
