import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem } from '@/lib/types';
import { getUserFromToken } from '@/lib/auth';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  updateCartItem: (index: number, item: CartItem) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const getCartStorageKey = () => {
  const user = getUserFromToken();
  return user ? `street_soul_cart_${user.sub}` : 'street_soul_cart_guest';
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // Cargar carrito inicial y monitorear cambios de usuario
  useEffect(() => {
    const loadCart = () => {
      const user = getUserFromToken();
      const newUserId = user?.sub || null;
      
      // Si cambió el usuario, limpiar el carrito del estado
      if (currentUserId !== null && currentUserId !== newUserId) {
        setCart([]);
      }
      
      setCurrentUserId(newUserId);
      
      // Cargar carrito del nuevo usuario
      const storageKey = getCartStorageKey();
      const savedCart = localStorage.getItem(storageKey);
      if (savedCart) {
        try {
          setCart(JSON.parse(savedCart));
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
          setCart([]);
        }
      } else {
        setCart([]);
      }
    };

    loadCart();

    // Escuchar cambios en el token (login/logout)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'street_soul_token') {
        loadCart();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // También escuchar un evento personalizado para cambios en la misma pestaña
    const handleAuthChange = () => {
      loadCart();
    };
    
    window.addEventListener('authChange', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, [currentUserId]);

  // Guardar carrito cuando cambia
  useEffect(() => {
    const storageKey = getCartStorageKey();
    if (cart.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } else {
      localStorage.removeItem(storageKey);
    }
  }, [cart]);

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(cartItem => 
        cartItem.plato.id === item.plato.id &&
        cartItem.notas === item.notas
      );

      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          cantidad: newCart[existingIndex].cantidad + item.cantidad
        };
        return newCart;
      } else {
        return [...prevCart, item];
      }
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const updateCartItem = (index: number, item: CartItem) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      newCart[index] = item;
      return newCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    const storageKey = getCartStorageKey();
    localStorage.removeItem(storageKey);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.cantidad, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateCartItem, 
        clearCart, 
        getTotalItems, 
        getTotalPrice 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
