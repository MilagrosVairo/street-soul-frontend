import React, { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { adminService } from '@/services/adminService';
import { Order } from '@/lib/types';
import { useNavigate } from 'react-router-dom';
import ConfirmModal from '@/components/ConfirmModal';

const AdminOrdersTrash: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; orderId: number | null }>({ isOpen: false, orderId: null });
  const navigate = useNavigate();

  useEffect(() => {
    loadDeletedOrders();
  }, []);

  const loadDeletedOrders = async () => {
    try {
      const data = await adminService.getDeletedOrders();
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading deleted orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = (id: number) => {
    setConfirmModal({ isOpen: true, orderId: id });
  };

  const confirmRestore = async () => {
    if (!confirmModal.orderId) return;

    try {
      await adminService.restoreOrder(confirmModal.orderId);
      loadDeletedOrders();
      setConfirmModal({ isOpen: false, orderId: null });
    } catch (error) {
      console.error('Error restoring order:', error);
      alert('Error al restaurar el pedido');
      setConfirmModal({ isOpen: false, orderId: null });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return 'bg-yellow-600';
      case 'EN_PREPARACION':
        return 'bg-blue-600';
      case 'EN_CAMINO':
        return 'bg-purple-600';
      case 'ENTREGADO':
        return 'bg-green-600';
      case 'CANCELADO':
        return 'bg-red-600';
      default:
        return 'bg-zinc-600';
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'PENDIENTE': 'Pendiente',
      'EN_PREPARACION': 'En Preparación',
      'EN_CAMINO': 'En Camino',
      'ENTREGADO': 'Entregado',
      'CANCELADO': 'Cancelado',
    };
    return statusMap[status] || status;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white text-xl">Cargando papelera...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-title text-4xl tracking-tighter text-white">PAPELERA DE</span>
              <span className="font-title text-4xl tracking-tighter text-rose-600">PEDIDOS</span>
            </div>
            <p className="text-zinc-400">Pedidos eliminados - Puedes restaurarlos cuando quieras</p>
          </div>
          <button
            onClick={() => navigate('/admin/pedidos')}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden opacity-75"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-white font-bold text-lg">Pedido #{order.id}</h3>
                        <span className="px-3 py-1 bg-red-600 text-white text-xs rounded-full">
                          Eliminado
                        </span>
                      </div>
                      <p className="text-zinc-400 text-sm">
                        {new Date(order.fecha).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 rounded-lg text-white font-semibold ${getStatusColor(order.estado)}`}>
                      {getStatusText(order.estado)}
                    </span>
                    <span className="text-rose-600 font-bold text-xl">${order.total}</span>
                    <button
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                      className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                    >
                      {expandedOrder === order.id ? (
                        <ChevronUp className="w-5 h-5 text-zinc-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-zinc-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedOrder === order.id && (
                  <div className="border-t border-white/5 pt-4 mt-4 space-y-4">
                    {/* Customer Info */}
                    <div>
                      <p className="text-zinc-500 text-sm mb-2">Cliente</p>
                      <p className="text-white font-semibold">
                        {order.cliente?.nombre || order.nombreCliente || 'Invitado'}
                      </p>
                    </div>

                    {/* Products */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Productos</h4>
                      <div className="space-y-3">
                        {order.items?.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-zinc-800 rounded-lg"
                          >
                            <div className="flex-1">
                              <p className="text-white font-medium">{item.plato?.nombre}</p>
                              <p className="text-zinc-400 text-sm">Cantidad: {item.cantidad}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-white font-bold">${item.precioUnitario}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Restore Button */}
                    <div className="flex justify-end pt-4 border-t border-white/5">
                      <button
                        onClick={() => handleRestore(order.id)}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Restaurar Pedido
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg">No hay pedidos eliminados</p>
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Restaurar Pedido"
        message="¿Estás seguro de que deseas restaurar este pedido?"
        confirmText="Restaurar"
        cancelText="Cancelar"
        type="success"
        onConfirm={confirmRestore}
        onCancel={() => setConfirmModal({ isOpen: false, orderId: null })}
      />
    </div>
  );
};

export default AdminOrdersTrash;
