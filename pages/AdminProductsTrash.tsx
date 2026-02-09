import React, { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { adminService } from '@/services/adminService';
import { Burger } from '@/lib/types';
import { useNavigate } from 'react-router-dom';
import ConfirmModal from '@/components/ConfirmModal';

const AdminProductsTrash: React.FC = () => {
  const [products, setProducts] = useState<Burger[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; productId: number | null }>({ isOpen: false, productId: null });
  const navigate = useNavigate();

  useEffect(() => {
    loadDeletedProducts();
  }, []);

  const loadDeletedProducts = async () => {
    try {
      const data = await adminService.getDeletedProducts();
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading deleted products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = (id: number) => {
    setConfirmModal({ isOpen: true, productId: id });
  };

  const confirmRestore = async () => {
    if (!confirmModal.productId) return;

    try {
      await adminService.restoreProduct(confirmModal.productId);
      loadDeletedProducts();
      setConfirmModal({ isOpen: false, productId: null });
    } catch (error) {
      console.error('Error restoring product:', error);
      alert('Error al restaurar el producto');
      setConfirmModal({ isOpen: false, productId: null });
    }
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
              <span className="font-title text-4xl tracking-tighter text-rose-600">PRODUCTOS</span>
            </div>
            <p className="text-zinc-400">Productos eliminados - Puedes restaurarlos cuando quieras</p>
          </div>
          <button
            onClick={() => navigate('/admin/productos')}
            className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden opacity-75"
            >
              <div className="relative h-48 bg-zinc-800">
                {product.imagen ? (
                  <img
                    src={product.imagen}
                    alt={product.nombre}
                    className="w-full h-full object-cover grayscale"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600">
                    Sin imagen
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-red-600 text-white text-xs rounded-full">
                    Eliminado
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-white font-bold text-lg mb-2">{product.nombre}</h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{product.descripcion}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-rose-600 font-bold text-xl">${product.precioBase}</span>
                  <span className="text-zinc-500 text-sm">{product.categorias[0]?.nombre}</span>
                </div>
                <button
                  onClick={() => handleRestore(product.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restaurar
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg">No hay productos eliminados</p>
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Restaurar Producto"
        message="¿Estás seguro de que deseas restaurar este producto?"
        confirmText="Restaurar"
        cancelText="Cancelar"
        type="success"
        onConfirm={confirmRestore}
        onCancel={() => setConfirmModal({ isOpen: false, productId: null })}
      />
    </div>
  );
};

export default AdminProductsTrash;
