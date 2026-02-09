
import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const { isLoggedIn, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = getTotalItems();

  return (
    <>
      <nav className={`fixed w-full max-w-full z-[100] transition-all duration-700 ease-out ${
        isScrolled ? 'bg-black/90 backdrop-blur-2xl py-4 border-b border-white/5' : 'bg-transparent py-10'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center w-full max-w-full">
          <button onClick={() => navigate('/')} className="relative z-[110] flex items-baseline gap-1">
            <span className="font-title text-3xl tracking-tighter text-white">STREET</span>
            <span className="font-title text-3xl tracking-tighter text-rose-600">SOUL</span>
          </button>

          <div className="hidden lg:flex items-center gap-10">
            <button 
              onClick={() => navigate('/#history')} 
              className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-500 hover:text-white transition-all duration-300"
            >
              History
            </button>
            <button 
              onClick={() => navigate('/#menu')} 
              className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-500 hover:text-white transition-all duration-300"
            >
              Menu
            </button>
            <button 
              onClick={() => navigate('/#benefits')} 
              className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-500 hover:text-white transition-all duration-300"
            >
              Benefits
            </button>

            {/* Cart Button - Only for non-admin users */}
            {!isAdmin && (
              <button 
                onClick={() => navigate('/cart')}
                className="relative p-2 text-zinc-400 hover:text-white transition-colors"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            )}

            {/* User Menu */}
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                {isAdmin ? (
                  <button 
                    onClick={() => navigate('/admin')}
                    className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.3em] text-rose-500 hover:text-rose-600 transition-all duration-300"
                  >
                    <Shield size={16} />
                    Admin Panel
                  </button>
                ) : (
                  <button 
                    onClick={() => navigate('/orders')}
                    className="text-[10px] uppercase font-bold tracking-[0.3em] text-zinc-500 hover:text-white transition-all duration-300"
                  >
                    My Orders
                  </button>
                )}
                <button 
                  onClick={logout}
                  className="bg-zinc-800 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-700 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="bg-rose-600 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-rose-700 transition-all transform hover:scale-105"
              >
                Login
              </button>
            )}
          </div>

          <button 
            className="lg:hidden relative z-[110] text-white p-2" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 bg-black z-[105] flex flex-col justify-center px-6 sm:px-12 transition-all duration-700 ease-in-out overflow-hidden ${
        isOpen ? 'opacity-100 translate-y-0 visible pointer-events-auto' : 'opacity-0 -translate-y-full invisible pointer-events-none'
      }`}>
        {/* Botón de cerrar visible */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white p-2 hover:text-rose-600 transition-colors z-[110]"
        >
          <X size={32} />
        </button>

        <div className="flex flex-col gap-6 w-full max-w-full">
          <span className="text-rose-600 font-bold tracking-[0.5em] text-[10px] uppercase mb-4">Navigation</span>
          <button 
            onClick={() => {
              setIsOpen(false);
              navigate('/');
            }}
            className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
          >
            HOME
          </button>
          <button 
            onClick={() => {
              setIsOpen(false);
              navigate('/#history');
            }}
            className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
          >
            HISTORY
          </button>
          <button 
            onClick={() => {
              setIsOpen(false);
              navigate('/#menu');
            }}
            className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
          >
            MENU
          </button>
          {!isAdmin && (
            <button 
              onClick={() => {
                setIsOpen(false);
                navigate('/cart');
              }}
              className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
            >
              CART {totalItems > 0 && `(${totalItems})`}
            </button>
          )}
          {isLoggedIn && (
            <>
              {isAdmin ? (
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/admin');
                  }}
                  className="text-6xl md:text-8xl font-title text-rose-600 hover:text-rose-700 transition-colors duration-300 leading-none text-left"
                >
                  ADMIN PANEL
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/orders');
                  }}
                  className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
                >
                  MY ORDERS
                </button>
              )}
              <button 
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="text-6xl md:text-8xl font-title text-white hover:text-rose-600 transition-colors duration-300 leading-none text-left"
              >
                LOGOUT
              </button>
            </>
          )}
          {!isLoggedIn && (
            <button 
              onClick={() => {
                setIsOpen(false);
                navigate('/login');
              }}
              className="text-6xl md:text-8xl font-title text-rose-600 hover:text-rose-700 transition-colors duration-300 leading-none text-left"
            >
              LOGIN
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
