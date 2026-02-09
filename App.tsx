
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import ScrollToTop from '@/components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BurgerDetail from './pages/BurgerDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminProductsTrash from './pages/AdminProductsTrash';
import AdminOrdersTrash from './pages/AdminOrdersTrash';
import AdminReports from './pages/AdminReports';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-rose-600 selection:text-white overflow-x-hidden w-full max-w-[100vw]">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/burger/:id" element={<BurgerDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              {/* Rutas de Productos */}
              <Route
                path="/admin/productos"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminProducts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminProducts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/productos/papelera"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminProductsTrash />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products/trash"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminProductsTrash />
                  </ProtectedRoute>
                }
              />
              
              {/* Rutas de Pedidos */}
              <Route
                path="/admin/pedidos"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pedidos/papelera"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminOrdersTrash />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/orders/trash"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminOrdersTrash />
                  </ProtectedRoute>
                }
              />
              
              {/* Rutas de Reportes */}
              <Route
                path="/admin/reportes"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminReports />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminReports />
                  </ProtectedRoute>
                }
              />
            </Routes>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
