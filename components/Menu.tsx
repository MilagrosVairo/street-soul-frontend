
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { burgerService } from '@/services/burgerService';
import { Burger } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const Menu: React.FC = () => {
  const [burgers, setBurgers] = useState<Burger[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  const { getTotalItems } = useCart();

  useEffect(() => {
    const loadBurgers = async () => {
      try {
        const data = await burgerService.getAllBurgers();
        setBurgers(data.filter(burger => burger.visible));
      } catch (error) {
        console.error('Error loading burgers:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBurgers();
  }, []);

  const handleAddToCart = (burger: Burger) => {
    navigate(`/burger/${burger.id}`);
  };

  if (loading) {
    return (
      <section id="menu" className="py-32 bg-[#0d0d0d]">
        <div className="container max-w-[1200px] mx-auto px-6">
          <div className="text-center text-zinc-500">Cargando menú...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-16 sm:py-24 md:py-32 bg-[#0d0d0d] w-full max-w-full overflow-hidden">
      <div className="container max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
        <div className="text-center mb-12 sm:mb-16 md:mb-24 max-w-3xl mx-auto">
          <span className="text-rose-700 font-bold tracking-[0.4em] text-[10px] uppercase block mb-4">La Selección</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white italic mb-6">Nuestras Piezas <span className="not-italic font-bold tracking-tighter uppercase">Maestras</span></h2>
          <p className="text-zinc-500 font-light text-lg">
            Una carta reducida diseñada para garantizar la máxima calidad en cada preparación. Simple, honesta y excepcional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {(showAll ? burgers : burgers.slice(0, 6)).map((burger) => (
            <div key={burger.id} className="group flex flex-col sm:flex-row gap-8 items-start">
              <div className="w-full sm:w-40 h-40 shrink-0 rounded-sm overflow-hidden bg-zinc-900 border border-white/5">
                {burger.imagen ? (
                  <img 
                    src={burger.imagen} 
                    alt={burger.nombre} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[20%]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700">
                    Sin imagen
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-baseline border-b border-white/10 pb-2">
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">{burger.nombre}</h3>
                  <span className="font-serif italic text-rose-700 text-lg">${burger.precioBase.toFixed(2)}</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed font-light">
                  {burger.descripcion}
                </p>
                <button 
                  onClick={() => handleAddToCart(burger)}
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 group-hover:text-rose-700 transition-colors pt-2"
                >
                  + Agregar al pedido
                </button>
              </div>
            </div>
          ))}
        </div>

        {burgers.length === 0 && !loading && (
          <div className="text-center text-zinc-500 py-12">
            No hay hamburguesas disponibles en este momento.
          </div>
        )}

        {/* Ver más button y navegación al carrito */}
        {burgers.length > 6 && (
          <div className="mt-16 flex flex-col items-center gap-6">
            {!showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="bg-zinc-900 border border-white/10 text-white px-12 py-4 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-zinc-800 hover:border-rose-600/50 transition-all"
              >
                Ver más productos
              </button>
            )}
            
            {showAll && (
              <button
                onClick={() => setShowAll(false)}
                className="bg-zinc-900 border border-white/10 text-white px-12 py-4 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-zinc-800 hover:border-rose-600/50 transition-all"
              >
                Ver menos
              </button>
            )}
          </div>
        )}

        {/* Botón ir al carrito (visible cuando hay items) */}
        {getTotalItems() > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => navigate('/cart')}
              className="bg-rose-600 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-[0.2em] hover:bg-rose-700 transition-all flex items-center gap-3 shadow-lg shadow-rose-600/20"
            >
              <ShoppingCart size={20} />
              Ir al carrito ({getTotalItems()})
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
