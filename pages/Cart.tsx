import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/services/orderService';
import { OrderRequest, Address, CartItem } from '@/lib/types';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, ArrowLeft, CheckCircle, Edit } from 'lucide-react';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart, getTotalPrice, getTotalItems, updateCartItem } = useCart();
  const { isLoggedIn, user } = useAuth();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editQuantity, setEditQuantity] = useState(1);
  const [editNotes, setEditNotes] = useState('');
  
  // Form data
  const [customerData, setCustomerData] = useState({
    nombre: '',
    telefono: '',
    email: ''
  });
  
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState<Partial<Address>>({
    nombre: '',
    calle: '',
    numero: '',
    esquina: '',
    especificaciones: '',
    telefono: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'EFECTIVO' | 'TARJETA_DEBITO' | 'TARJETA_CREDITO' | 'TRANSFERENCIA'>('EFECTIVO');
  
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const handleRemoveItem = (index: number) => {
    removeFromCart(index);
  };

  const startEditing = (index: number, item: CartItem) => {
    setEditingIndex(index);
    setEditQuantity(item.cantidad);
    setEditNotes(item.notas || '');
  };

  const cancelEditing = () => {
    setEditingIndex(null);
    setEditQuantity(1);
    setEditNotes('');
  };

  const saveEdit = (index: number) => {
    const item = cart[index];
    const updatedItem: CartItem = {
      ...item,
      cantidad: editQuantity,
      notas: editNotes || undefined
    };
    updateCartItem(index, updatedItem);
    cancelEditing();
  };

  const canProceedStep1 = () => {
    if (isLoggedIn) return true;
    return customerData.nombre && customerData.telefono;
  };

  const canProceedStep2 = () => {
    if (deliveryMethod === 'pickup') return true;
    return address.calle && address.numero && address.esquina;
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    try {
      // Validar que los campos requeridos para invitados estén presentes
      if (!isLoggedIn && (!customerData.nombre || !customerData.telefono)) {
        alert('Por favor completa tu nombre y teléfono');
        setLoading(false);
        setStep(1);
        return;
      }

      // Validar dirección si es delivery
      if (deliveryMethod === 'delivery') {
        if (!address.calle || !address.numero || !address.esquina) {
          alert('Por favor completa todos los campos de la dirección');
          setLoading(false);
          setStep(2);
          return;
        }
      }

      const orderData: OrderRequest = {
        clienteId: isLoggedIn && user ? parseInt(user.id) : undefined,
        nombre: !isLoggedIn && customerData.nombre ? customerData.nombre : undefined,
        telefono: !isLoggedIn && customerData.telefono ? customerData.telefono : undefined,
        items: cart.map(item => ({
          platoId: item.plato.id,
          cantidad: item.cantidad,
          precioUnitario: item.precio,
          precioBase: item.precioBase,
          notas: item.notas
        })),
        direccion: deliveryMethod === 'delivery' ? address as Address : undefined,
        retiraLocal: deliveryMethod === 'pickup',
        formaPago: paymentMethod,
        total: getTotalPrice()
      };

      console.log('Sending order data:', orderData);

      const order = await orderService.createOrder(orderData);
      setOrderId(order.id);
      setOrderConfirmed(true);
      clearCart();
    } catch (error: any) {
      console.error('Error placing order:', error);
      const errorMsg = error.response?.data?.mensaje || 'Error al realizar el pedido. Por favor, intenta nuevamente.';
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !orderConfirmed) {
    return (
      <div className="min-h-screen bg-zinc-950 pt-32 pb-20">
        <div className="container max-w-4xl mx-auto px-6 text-center py-20">
          <ShoppingCart size={64} className="mx-auto mb-4 text-zinc-700" />
          <h2 className="text-3xl font-bold text-white mb-3">Tu carrito está vacío</h2>
          <p className="text-zinc-400 mb-8">¡Agrega algunas hamburguesas deliciosas!</p>
          <button 
            onClick={() => navigate('/#menu')}
            className="bg-rose-600 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all"
          >
            Agregar productos
          </button>
        </div>
      </div>
    );
  }

  if (orderConfirmed) {
    return (
      <div className="min-h-screen bg-zinc-950 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center py-20">
            <div className="mb-8">
              <CheckCircle size={80} className="mx-auto text-green-500 animate-bounce" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">¡Pedido Confirmado!</h2>
            <p className="text-lg sm:text-xl text-zinc-400 mb-2">Pedido #{orderId}</p>
            <p className="text-sm sm:text-base text-zinc-500 mb-8">
              Hemos recibido tu pedido correctamente. Te notificaremos cuando esté en preparación.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => navigate('/#menu')}
                className="bg-rose-600 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all"
              >
                Agregar más productos
              </button>
              {isLoggedIn && (
                <button 
                  onClick={() => navigate('/orders')}
                  className="border border-white/20 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/40 transition-all"
                >
                  Ver mis pedidos
                </button>
              )}
              <button 
                onClick={() => navigate('/')}
                className="border border-white/20 text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/40 transition-all"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">Carrito</h1>
          <button
            onClick={() => navigate('/#menu')}
            className="border border-white/20 text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-rose-600 hover:text-rose-600 transition-all flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Agregar más productos</span>
            <span className="sm:hidden">Agregar más</span>
          </button>
        </div>
        
        {/* Progress Steps */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full font-bold text-sm sm:text-base ${
                  step >= s ? 'bg-rose-600 text-white' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`h-0.5 w-8 sm:w-16 ${step > s ? 'bg-rose-600' : 'bg-zinc-800'}`} />}
              </React.Fragment>
            ))}
          </div>
          <div className="text-center text-zinc-400 text-sm">
            {step === 1 && 'Datos de contacto'}
            {step === 2 && 'Método de entrega'}
            {step === 3 && 'Confirmación'}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items - Left Side */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="bg-zinc-900/50 border border-white/5 rounded-xl p-6">
                {editingIndex === index ? (
                  // Modo edición
                  <div className="space-y-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-white">{item.plato.nombre}</h3>
                      <button 
                        onClick={cancelEditing}
                        className="text-zinc-400 hover:text-white transition-colors text-sm"
                      >
                        Cancelar
                      </button>
                    </div>
                    
                    <div>
                      <label className="text-sm text-zinc-400 mb-2 block">Cantidad</label>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setEditQuantity(Math.max(1, editQuantity - 1))}
                          className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center hover:border-rose-600/50 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="text-lg font-bold w-8 text-center text-white">{editQuantity}</span>
                        <button 
                          onClick={() => setEditQuantity(editQuantity + 1)}
                          className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center hover:border-rose-600/50 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm text-zinc-400 mb-2 block">Notas especiales</label>
                      <textarea
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="Ej: Sin cebolla, punto medio, etc."
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                        rows={2}
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => saveEdit(index)}
                        className="flex-1 bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                      >
                        Guardar cambios
                      </button>
                      <button
                        onClick={() => handleRemoveItem(index)}
                        className="px-4 bg-red-600/10 text-red-500 py-2 rounded-lg font-semibold hover:bg-red-600/20 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo vista
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-zinc-800 flex-shrink-0">
                      <img 
                        src={item.plato.imagen} 
                        alt={item.plato.nombre}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-white">{item.plato.nombre}</h3>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => startEditing(index, item)}
                            className="text-blue-500 hover:text-blue-400 transition-colors"
                            title="Editar"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleRemoveItem(index)}
                            className="text-red-500 hover:text-red-400 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                      
                      {item.notas && (
                        <div className="text-sm text-zinc-400 italic mb-2">
                          Nota: {item.notas}
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-zinc-400">Cantidad: {item.cantidad}</span>
                        <span className="text-lg font-bold text-rose-600">
                          ${(item.precio * item.cantidad).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Checkout Form - Right Side */}
          <div className="md:col-span-1">
            <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 sticky top-32">
              {/* Step 1: Customer Data */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white mb-4">Datos de contacto</h3>
                  
                  {!isLoggedIn ? (
                    <>
                      <input 
                        type="text"
                        placeholder="Nombre completo"
                        value={customerData.nombre}
                        onChange={(e) => setCustomerData({...customerData, nombre: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <input 
                        type="tel"
                        placeholder="Teléfono"
                        value={customerData.telefono}
                        onChange={(e) => setCustomerData({...customerData, telefono: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <input 
                        type="email"
                        placeholder="Email (opcional)"
                        value={customerData.email}
                        onChange={(e) => setCustomerData({...customerData, email: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      
                      <div className="pt-4 border-t border-white/10">
                        <button 
                          onClick={() => navigate('/login')}
                          className="w-full text-center text-sm text-rose-600 hover:text-rose-500"
                        >
                          ¿Ya tienes cuenta? Inicia sesión
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-zinc-400 mb-2">Logueado como:</p>
                      <p className="text-white font-bold">{user?.username}</p>
                    </div>
                  )}
                  
                  <button 
                    onClick={() => {
                      setStep(2);
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }}
                    disabled={!canProceedStep1()}
                    className="w-full bg-rose-600 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Continuar <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2: Delivery Method & Payment */}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white mb-4">Método de entrega</h3>
                  
                  <div className="space-y-2">
                    <button 
                      onClick={() => setDeliveryMethod('delivery')}
                      className={`w-full p-4 rounded-lg border transition-all text-left ${
                        deliveryMethod === 'delivery' 
                          ? 'border-rose-600 bg-rose-600/10' 
                          : 'border-white/10 bg-zinc-800'
                      }`}
                    >
                      <div className="font-bold text-white">Delivery</div>
                      <div className="text-sm text-zinc-400">Envío a domicilio</div>
                    </button>
                    
                    <button 
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`w-full p-4 rounded-lg border transition-all text-left ${
                        deliveryMethod === 'pickup' 
                          ? 'border-rose-600 bg-rose-600/10' 
                          : 'border-white/10 bg-zinc-800'
                      }`}
                    >
                      <div className="font-bold text-white">Retiro en local</div>
                      <div className="text-sm text-zinc-400">Pasar a buscar</div>
                    </button>
                  </div>

                  {deliveryMethod === 'delivery' && (
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <input 
                        type="text"
                        placeholder="Calle"
                        value={address.calle}
                        onChange={(e) => setAddress({...address, calle: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="Número"
                        value={address.numero}
                        onChange={(e) => setAddress({...address, numero: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <input 
                        type="text"
                        placeholder="Esquina"
                        value={address.esquina}
                        onChange={(e) => setAddress({...address, esquina: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <input 
                        type="tel"
                        placeholder="Teléfono de contacto"
                        value={address.telefono}
                        onChange={(e) => setAddress({...address, telefono: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                      />
                      <textarea 
                        placeholder="Especificaciones (apto, referencias, etc.)"
                        value={address.especificaciones}
                        onChange={(e) => setAddress({...address, especificaciones: e.target.value})}
                        className="w-full p-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:border-rose-600/50 focus:outline-none"
                        rows={2}
                      />
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10">
                    <h4 className="font-bold text-white mb-3">Forma de pago</h4>
                    <div className="space-y-2">
                      {(['EFECTIVO', 'TARJETA_DEBITO', 'TARJETA_CREDITO', 'TRANSFERENCIA'] as const).map((method) => (
                        <button 
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`w-full p-3 rounded-lg border transition-all text-left ${
                            paymentMethod === method 
                              ? 'border-rose-600 bg-rose-600/10 text-white' 
                              : 'border-white/10 bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {method.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setStep(1);
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }}
                      className="flex-1 border border-white/20 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/40 transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft size={18} /> Atrás
                    </button>
                    <button 
                      onClick={() => {
                        setStep(3);
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }}
                      disabled={!canProceedStep2()}
                      className="flex-1 bg-rose-600 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      Continuar <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white mb-4">Resumen del pedido</h3>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Items:</span>
                      <span className="text-white">{getTotalItems()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Entrega:</span>
                      <span className="text-white">{deliveryMethod === 'delivery' ? 'Delivery' : 'Retiro'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Pago:</span>
                      <span className="text-white">{paymentMethod.replace('_', ' ')}</span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-xl font-bold text-white">Total:</span>
                      <span className="text-3xl font-bold text-rose-600">${getTotalPrice().toFixed(2)}</span>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setStep(2);
                          window.scrollTo({ top: 0, behavior: 'instant' });
                        }}
                        className="flex-1 border border-white/20 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/40 transition-all flex items-center justify-center gap-2"
                      >
                        <ArrowLeft size={18} /> Atrás
                      </button>
                      <button 
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="flex-1 bg-rose-600 text-white py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-rose-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? 'Procesando...' : 'Confirmar'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
