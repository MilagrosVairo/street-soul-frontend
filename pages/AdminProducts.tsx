import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { adminService } from '@/services/adminService';
import { Burger } from '@/lib/types';
import ConfirmModal from '@/components/ConfirmModal';

const AdminProducts: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Burger[]>([]);
  const [categorias, setCategorias] = useState<Array<{ id: number; nombre: string; descripcion: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Burger | null>(null);
  const [confirmModal, setConfirmModal] = useState<{ isOpen: boolean; productId: number | null }>({ isOpen: false, productId: null });
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    categoriaId: 0,
    visible: true,
  });

  useEffect(() => {
    loadProducts();
    loadCategorias();
  }, []);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  const loadProducts = async () => {
    try {
      const data = await adminService.getAllProducts();
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategorias = async () => {
    try {
      const data = await adminService.getCategorias();
      setCategorias(data || []);
    } catch (error) {
      console.error('Error loading categorias:', error);
    }
  };

  const handleOpenModal = (product?: Burger) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        nombre: product.nombre,
        descripcion: product.descripcion,
        precio: product.precioBase,
        imagen: product.imagen,
        categoriaId: product.categorias[0]?.id || 0,
        visible: product.visible,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        nombre: '',
        descripcion: '',
        precio: 0,
        imagen: '',
        categoriaId: categorias[0]?.id || 0,
        visible: true,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: '',
      categoriaId: 0,
      visible: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const categoriaSeleccionada = categorias.find(c => c.id === formData.categoriaId);
      if (!categoriaSeleccionada) {
        alert('Por favor selecciona una categoría válida');
        return;
      }

      const productData = {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
        precioBase: formData.precio,
        imagen: formData.imagen,
        categorias: [categoriaSeleccionada],
        visible: formData.visible,
      };

      if (editingProduct) {
        await adminService.updateProduct(editingProduct.id, productData);
      } else {
        await adminService.createProduct(productData as any);
      }

      loadProducts();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error al guardar el producto');
    }
  };

  const handleDelete = (id: number) => {
    setConfirmModal({ isOpen: true, productId: id });
  };

  const confirmDelete = async () => {
    if (!confirmModal.productId) return;

    try {
      await adminService.softDeleteProduct(confirmModal.productId);
      loadProducts();
      setConfirmModal({ isOpen: false, productId: null });
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error al eliminar el producto');
      setConfirmModal({ isOpen: false, productId: null });
    }
  };

  const handleToggleVisibility = async (id: number) => {
    try {
      await adminService.toggleProductVisibility(id);
      loadProducts();
    } catch (error) {
      console.error('Error toggling visibility:', error);
      alert('Error al cambiar visibilidad');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white text-xl">Cargando productos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-24 sm:py-28 md:py-32 px-4 sm:px-6">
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-title text-2xl sm:text-3xl md:text-4xl tracking-tighter text-white">GESTIÓN DE</span>
              <span className="font-title text-2xl sm:text-3xl md:text-4xl tracking-tighter text-rose-600">PRODUCTOS</span>
            </div>
            <p className="text-zinc-400 text-sm sm:text-base">Administra el catálogo de hamburguesas</p>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={() => navigate('/admin/productos/papelera')}
              className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors text-sm"
            >
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Papelera</span>
            </button>
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors text-sm"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Nuevo Producto</span>
              <span className="sm:hidden">Nuevo</span>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden"
            >
              <div className="relative h-48 bg-zinc-800">
                {product.imagen ? (
                  <img
                    src={product.imagen}
                    alt={product.nombre}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600">
                    Sin imagen
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  {product.visible ? (
                    <span className="px-3 py-1 bg-green-600 text-white text-xs rounded-full">
                      Visible
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-zinc-600 text-white text-xs rounded-full">
                      Oculto
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-white font-bold text-lg mb-2">{product.nombre}</h3>
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{product.descripcion}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-rose-600 font-bold text-xl">${product.precioBase}</span>
                  <span className="text-zinc-500 text-sm">{product.categorias[0]?.nombre}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleToggleVisibility(product.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
                    title={product.visible ? 'Ocultar' : 'Mostrar'}
                  >
                    {product.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleOpenModal(product)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-lg">No hay productos aún. ¡Crea el primero!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 sm:p-6 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseModal();
            }
          }}
        >
          <div className="bg-zinc-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10 my-auto">
            <div className="p-4 sm:p-6 md:p-8">
              <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">Nombre</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-rose-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">Descripción</label>
                  <textarea
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-rose-600 h-24 resize-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">Precio</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: parseFloat(e.target.value) })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-rose-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">URL de Imagen</label>
                  <input
                    type="url"
                    value={formData.imagen}
                    onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-rose-600 text-sm"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2">Categoría</label>
                  <select
                    value={formData.categoriaId}
                    onChange={(e) => setFormData({ ...formData, categoriaId: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-rose-600"
                    required
                  >
                    <option value={0}>Selecciona una categoría</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="visible"
                    checked={formData.visible}
                    onChange={(e) => setFormData({ ...formData, visible: e.target.checked })}
                    className="w-4 h-4 accent-rose-600"
                  />
                  <label htmlFor="visible" className="text-zinc-400 text-sm">
                    Producto visible en el menú
                  </label>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors text-sm sm:text-base order-1 sm:order-2"
                  >
                    {editingProduct ? 'Guardar Cambios' : 'Crear Producto'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors text-sm sm:text-base order-2 sm:order-1"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal de confirmación */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Eliminar Producto"
        message="¿Estás seguro de que deseas eliminar este producto? Se moverá a la papelera."
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
        onConfirm={confirmDelete}
        onCancel={() => setConfirmModal({ isOpen: false, productId: null })}
      />
    </div>
  );
};

export default AdminProducts;
