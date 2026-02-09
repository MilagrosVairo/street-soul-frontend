import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckCircle, XCircle, Package, ChevronDown, ChevronUp, Trash2, ArrowLeft } from 'lucide-react';
import { adminService } from '@/services/adminService';
import { websocketService } from '@/services/websocketService';
import { Order } from '@/lib/types';
import ConfirmModal from '@/components/ConfirmModal';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('TODOS');
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; orderId: number | null }>({ isOpen: false, orderId: null });
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();

    // Conectar WebSocket
    websocketService.connect(
      () => {
        console.log('Admin conectado a WebSocket');
        
        // Suscribirse a nuevos pedidos
        const unsubscribeNewOrders = websocketService.subscribeToNewOrders((newOrder) => {
          console.log('Nuevo pedido recibido en Admin:', newOrder);
          setOrders((prevOrders) => [newOrder, ...prevOrders]);
          
          // Mostrar notificación
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Nuevo Pedido', {
              body: `Pedido #${newOrder.id} - $${newOrder.total}`,
              icon: '/favicon.ico'
            });
          }
        });

        // Suscribirse a cambios de estado
        const unsubscribeStatus = websocketService.subscribeToOrderStatusUpdates((updatedOrder) => {
          console.log('Estado actualizado en Admin:', updatedOrder);
          setOrders((prevOrders) =>
            prevOrders.map((order) =>
              order.id === updatedOrder.id ? updatedOrder : order
            )
          );
        });

        return () => {
          unsubscribeNewOrders();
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

  const loadOrders = async () => {
    try {
      const data = await adminService.getAllOrders(0, 100);
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      // No necesitamos recargar, el WebSocket actualizará automáticamente
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error al actualizar el estado del pedido');
    }
  };

  const handleSoftDelete = (orderId: number) => {
    setConfirmModal({ isOpen: true, orderId });
  };

  const confirmDelete = async () => {
    if (!confirmModal.orderId) return;
    
    try {
      await adminService.softDeleteOrder(confirmModal.orderId);
      loadOrders();
      setConfirmModal({ isOpen: false, orderId: null });
    } catch (error) {
      console.error('Error soft deleting order:', error);
      alert('Error al eliminar el pedido');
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDIENTE':
        return <Clock className="w-4 h-4" />;
      case 'ENTREGADO':
        return <CheckCircle className="w-4 h-4" />;
      case 'CANCELADO':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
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

  const filteredOrders = filterStatus === 'TODOS'
    ? orders
    : orders.filter(order => order.estado === filterStatus);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white text-xl">Cargando pedidos...</div>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
            <div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-title text-2xl sm:text-3xl md:text-4xl tracking-tighter text-white">GESTIÓN DE</span>
                <span className="font-title text-2xl sm:text-3xl md:text-4xl tracking-tighter text-rose-600">PEDIDOS</span>
              </div>
              <p className="text-zinc-400 text-sm sm:text-base">Administra y actualiza el estado de los pedidos</p>
            </div>
            <button
              onClick={() => navigate('/admin/pedidos/papelera')}
              className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Papelera</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex gap-2 flex-wrap">
          {['TODOS', 'PENDIENTE', 'EN_PREPARACION', 'EN_CAMINO', 'ENTREGADO', 'CANCELADO'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === status
                  ? 'bg-rose-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
              }`}
            >
              {status === 'TODOS' ? 'Todos' : getStatusText(status)}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden"
            >
              <div className="p-6">
                {/* Header - Always Visible */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div>
                      <h3 className="text-white font-bold text-lg">Pedido #{order.id}</h3>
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
                    {/* Customer Info and Address */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-zinc-500 text-sm mb-2">Cliente</p>
                        <p className="text-white font-semibold mb-1">
                          {order.cliente?.nombre || order.nombreCliente || 'Invitado'}
                        </p>
                        {order.cliente?.email && (
                          <p className="text-zinc-400 text-sm">
                            <span className="text-zinc-500">Email:</span> {order.cliente.email}
                          </p>
                        )}
                        {(order.cliente?.telefono || order.telefonoCliente) && (
                          <p className="text-zinc-400 text-sm">
                            <span className="text-zinc-500">Teléfono:</span> {order.cliente?.telefono || order.telefonoCliente}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className="text-zinc-500 text-sm mb-2">
                          {order.retiraLocal ? 'Tipo de Entrega' : 'Dirección de Entrega'}
                        </p>
                        {order.retiraLocal ? (
                          <div className="flex items-center gap-2">
                            <Package className="w-5 h-5 text-rose-600" />
                            <p className="text-white font-semibold">Retiro en Local</p>
                          </div>
                        ) : order.direccion ? (
                          <div className="space-y-1">
                            <p className="text-zinc-400 text-sm">
                              <span className="text-zinc-500">Calle:</span>{' '}
                              <span className="text-white">{order.direccion.calle}</span>
                            </p>
                            {order.direccion.numero && (
                              <p className="text-zinc-400 text-sm">
                                <span className="text-zinc-500">Número:</span>{' '}
                                <span className="text-white">{order.direccion.numero}</span>
                              </p>
                            )}
                            {order.direccion.esquina && (
                              <p className="text-zinc-400 text-sm">
                                <span className="text-zinc-500">Esquina:</span>{' '}
                                <span className="text-white">{order.direccion.esquina}</span>
                              </p>
                            )}
                            {order.direccion.telefono && (
                              <p className="text-zinc-400 text-sm">
                                <span className="text-zinc-500">Teléfono:</span>{' '}
                                <span className="text-white">{order.direccion.telefono}</span>
                              </p>
                            )}
                            {order.direccion.especificaciones && (
                              <p className="text-zinc-400 text-sm">
                                <span className="text-zinc-500">Especificaciones:</span>{' '}
                                <span className="text-white">{order.direccion.especificaciones}</span>
                              </p>
                            )}
                          </div>
                        ) : (
                          <p className="text-zinc-500">Sin dirección especificada</p>
                        )}
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between">
                      <p className="text-zinc-500 text-sm">Estado del Pedido</p>
                      <select
                        value={order.estado}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`px-4 py-2 rounded-lg text-white font-semibold appearance-none cursor-pointer ${getStatusColor(
                          order.estado
                        )} focus:outline-none focus:ring-2 focus:ring-rose-600`}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 0.5rem center',
                          backgroundSize: '1.5rem',
                          paddingRight: '2.5rem'
                        }}
                      >
                        <option value="PENDIENTE">Pendiente</option>
                        <option value="EN_PREPARACION">En Preparación</option>
                        <option value="EN_CAMINO">En Camino</option>
                        <option value="ENTREGADO">Entregado</option>
                        <option value="CANCELADO">Cancelado</option>
                      </select>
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
                              {item.notas && (
                                <p className="text-zinc-500 text-xs mt-1">Notas: {item.notas}</p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-white font-bold">${item.precioUnitario}</p>
                              <p className="text-zinc-400 text-sm">
                                Subtotal: ${item.precioUnitario * item.cantidad}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {order.notas && (
                        <div className="mt-4">
                          <h4 className="text-white font-semibold mb-2">Notas del Pedido</h4>
                          <p className="text-zinc-400 bg-zinc-800 p-3 rounded-lg">{order.notas}</p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-4 border-t border-white/5">
                      <button
                        onClick={() => handleSoftDelete(order.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        Eliminar Pedido
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg">
              {filterStatus === 'TODOS'
                ? 'No hay pedidos aún'
                : `No hay pedidos con estado "${getStatusText(filterStatus)}"`}
            </p>
          </div>
        )}
      </div>
      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Eliminar Pedido"
        message="¿Estás seguro de que deseas eliminar este pedido? Se moverá a la papelera."
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmModal({ isOpen: false, orderId: null })}
      />    </div>
  );
};

export default AdminOrders;
