import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, ArrowLeft, Shield } from 'lucide-react';
import { burgerService } from '@/services/burgerService';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Burger, CartItem } from '@/lib/types';

const BurgerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAdmin } = useAuth();
  
  const [burger, setBurger] = useState<Burger | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const loadBurger = async () => {
      if (!id) return;
      
      try {
        const data = await burgerService.getBurgerById(parseInt(id));
        setBurger(data);
      } catch (error) {
        console.error('Error loading burger:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBurger();
  }, [id]);

  const calculateTotal = (): number => {
    if (!burger) return 0;
    return burger.precioBase * quantity;
  };

  const handleAddToCart = () => {
    if (!burger) return;

    const cartItem: CartItem = {
      plato: burger,
      cantidad: quantity,
      precio: calculateTotal() / quantity,
      precioBase: burger.precioBase,
      notas: notes || undefined
    };

    addToCart(cartItem);
    
    // Mostrar confirmación
    setAddedToCart(true);
    
    // Resetear el formulario para agregar otro
    setQuantity(1);
    setNotes('');
    
    // Ocultar la confirmación después de 3 segundos
    setTimeout(() => {
      setAddedToCart(false);
    }, 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white">Cargando...</div>
      </div>
    );
  }

  if (!burger) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-white">Producto no encontrado</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/#menu')}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="text-sm uppercase tracking-wider">Volver al menú</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {/* Image */}
          <div className="aspect-square rounded-lg overflow-hidden bg-zinc-900 border border-white/5">
            <img 
              src={burger.imagen} 
              alt={burger.nombre}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 uppercase tracking-tight">{burger.nombre}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">{burger.descripcion}</p>
            </div>

            <div className="text-2xl sm:text-3xl font-serif italic text-rose-600">
              ${burger.precioBase.toFixed(2)}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="text-sm uppercase tracking-wider text-zinc-500 font-bold">Notas especiales</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej: Sin cebolla, punto medio, etc."
                className="w-full p-3 bg-zinc-900/50 border border-white/5 rounded-lg text-zinc-300 placeholder-zinc-600 focus:border-rose-600/50 focus:outline-none"
                rows={3}
              />
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm uppercase tracking-wider text-zinc-500 font-bold">Cantidad:</span>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center hover:border-rose-600/50 transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center hover:border-rose-600/50 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="pt-6 border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-zinc-400">Total:</span>
                <span className="text-3xl font-bold text-white">${calculateTotal().toFixed(2)}</span>
              </div>
              
              {isAdmin ? (
                <div className="mb-4 p-6 bg-rose-600/10 border border-rose-600/30 rounded-lg text-center">
                  <Shield size={40} className="mx-auto mb-3 text-rose-500" />
                  <p className="text-rose-500 font-bold text-lg mb-2">Acceso de Administrador</p>
                  <p className="text-zinc-400 text-sm">
                    Los administradores no pueden realizar pedidos. Esta funcionalidad está disponible solo para clientes.
                  </p>
                </div>
              ) : (
                <>
                  {addedToCart && (
                    <div className="mb-4 p-4 bg-green-600/10 border border-green-600/30 rounded-lg">
                      <p className="text-green-500 text-center font-semibold">
                        Agregado al carrito correctamente
                      </p>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <button 
                      onClick={handleAddToCart}
                      className="w-full bg-rose-600 text-white py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all flex items-center justify-center gap-2 touch-manipulation"
                    >
                      <ShoppingCart size={20} />
                      Agregar al carrito
                    </button>
                    
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button 
                        onClick={() => navigate('/#menu')}
                        className="flex-1 border border-white/20 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/40 transition-all flex items-center justify-center gap-2 touch-manipulation"
                      >
                        <ArrowLeft size={18} />
                        <span className="hidden sm:inline">Seguir comprando</span>
                        <span className="sm:hidden">Seguir</span>
                      </button>
                      <button 
                        onClick={() => navigate('/cart')}
                        className="flex-1 bg-zinc-800 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-zinc-700 transition-all flex items-center justify-center gap-2 touch-manipulation"
                      >
                        <ShoppingCart size={18} />
                        Ver carrito
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BurgerDetail;
