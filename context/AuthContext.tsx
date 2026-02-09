import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { isAuthenticated, getUserFromToken, clearAuth, saveAuthToken } from '@/lib/auth';

interface User {
  id: string;
  username: string;
  rol: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const startTime = Date.now();
      
      if (isAuthenticated()) {
        const userData = getUserFromToken();
        if (userData) {
          setUser({
            id: userData.sub,
            username: userData.username,
            rol: userData.rol
          });
          setIsLoggedIn(true);
        } else {
          clearAuth();
          setUser(null);
          setIsLoggedIn(false);
        }
      }
      
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 3000 - elapsedTime);
      
      setTimeout(() => {
        setLoading(false);
      }, remainingTime);
    };

    checkAuth();
  }, []);

  const login = (token: string) => {
    saveAuthToken(token);
    const userData = getUserFromToken();
    if (userData) {
      setUser({
        id: userData.sub,
        username: userData.username,
        rol: userData.rol
      });
      setIsLoggedIn(true);
      // Disparar evento para que otros contextos sepan que cambió la autenticación
      window.dispatchEvent(new Event('authChange'));
    }
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setIsLoggedIn(false);
    // Disparar evento para que otros contextos sepan que cambió la autenticación
    window.dispatchEvent(new Event('authChange'));
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, isAdmin: user?.rol === 'ADMIN', loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
