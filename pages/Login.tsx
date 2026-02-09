import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/authService';

declare global {
  interface Window {
    google: any;
  }
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoggedIn } = useAuth();
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
      return;
    }

    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    
    // Cargar Google OAuth si hay un clientId configurado
    if (googleClientId && googleClientId.includes('apps.googleusercontent.com')) {
      const loadGoogleScript = () => {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        
        script.onerror = () => {
          console.warn('No se pudo cargar Google OAuth');
          setGoogleEnabled(false);
        };
        
        document.body.appendChild(script);

        script.onload = () => {
          setTimeout(() => {
            try {
              const buttonDiv = document.getElementById('googleSignInButton');
              if (window.google && buttonDiv) {
                window.google.accounts.id.initialize({
                  client_id: googleClientId,
                  callback: handleCredentialResponse,
                });

                window.google.accounts.id.renderButton(
                  buttonDiv,
                  { 
                    theme: 'filled_black',
                    size: 'large',
                    text: 'continue_with',
                    shape: 'pill',
                    width: 250,
                    locale: 'es'
                  }
                );
                setIsGoogleLoaded(true);
              }
            } catch (err) {
              console.warn('Error al inicializar Google OAuth:', err);
              setGoogleEnabled(false);
            }
          }, 100);
        };
      };

      loadGoogleScript();
    } else {
      setGoogleEnabled(false);
    }
  }, [isLoggedIn, navigate]);

  const handleCredentialResponse = async (response: any) => {
    try {
      const { token } = await authService.loginWithGoogle(response.credential);
      login(token);
      navigate('/');
    } catch (error) {
      console.error('Error logging in:', error);
      setError('Error al iniciar sesión. Por favor, intenta nuevamente.');
    }
  };

  const validatePassword = (pass: string) => {
    const minLength = pass.length >= 8;
    const hasUpperCase = /[A-Z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    
    return {
      minLength,
      hasUpperCase,
      hasNumber,
      hasSpecialChar,
      isValid: minLength && hasUpperCase && hasNumber && hasSpecialChar
    };
  };

  const passwordValidation = validatePassword(password);

  const handleEmailLogin = async () => {
    setError('');
    
    if (!email || !password) {
      setError('Por favor ingresa email y contraseña');
      return;
    }

    setLoading(true);
    try {
      const { token } = await authService.loginWithEmail(email, password);
      login(token);
      navigate('/');
    } catch (error: any) {
      console.error('Error logging in with email:', error);
      const status = error.response?.status;
      const errorData = error.response?.data;
      
      if (status === 429) {
        const lockTime = errorData?.lockTimeSeconds ? Math.ceil(errorData.lockTimeSeconds / 60) : 15;
        setError(`Demasiados intentos fallidos. Por favor espera ${lockTime} minutos antes de intentar nuevamente.`);
      } else if (status === 404) {
        setError('¿No tienes una cuenta? Regístrate para continuar.');
      } else if (status === 401) {
        const remaining = errorData?.remainingAttempts;
        if (remaining !== undefined && remaining > 0) {
          setError(`Contraseña incorrecta. Te quedan ${remaining} intentos.`);
        } else {
          setError('Contraseña incorrecta. Verifica e intenta nuevamente.');
        }
      } else {
        setError('Verifica tu email y contraseña e intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setError('');
    
    if (!name || !apellido || !telefono || !email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    const validation = validatePassword(password);
    if (!validation.isValid) {
      setError('La contraseña no cumple con los requisitos de seguridad');
      setPasswordTouched(true);
      return;
    }

    setLoading(true);
    try {
      const { token } = await authService.registerWithEmail(email, name, apellido, telefono, password);
      login(token);
      navigate('/');
    } catch (error: any) {
      console.error('Error registering:', error);
      const errorMessage = error.response?.data?.mensaje || 'Error al registrarse. Intenta con otro email.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 sm:px-6 pt-32 pb-24 w-full max-w-full overflow-hidden">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex items-baseline justify-center gap-2 mb-8">
            <span className="font-title text-5xl tracking-tighter text-white">STREET</span>
            <span className="font-title text-5xl tracking-tighter text-rose-600">SOUL</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            {isRegister ? 'Crear Cuenta' : 'Bienvenido'}
          </h2>
          <p className="text-zinc-400">
            {isRegister ? 'Regístrate para realizar pedidos' : 'Inicia sesión para realizar pedidos y acceder a tu historial'}
          </p>
        </div>

        <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-4 sm:p-6 md:p-8">
          <div className="flex flex-col items-center space-y-6">
            {/* Google Sign In Button Container */}
            {googleEnabled && (
              <>
                <div id="googleSignInButton" className="w-full max-w-full flex justify-center overflow-hidden"></div>
                
                {isGoogleLoaded && (
                  <div className="relative w-full">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-zinc-900 text-zinc-500 uppercase tracking-wider text-xs">
                        O
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Demo Login Form */}
            <div className="w-full space-y-4">

              <div className="space-y-4">
                {error && (
                  <div className="bg-rose-600/10 border border-rose-600/20 rounded-lg p-3 text-rose-400 text-sm">
                    {error}
                  </div>
                )}
                
                {/* Hidden decoy to confuse password managers */}
                <input type="text" style={{position: 'absolute', opacity: 0, height: 0, width: 0}} tabIndex={-1} />
                
                {isRegister && (
                  <>
                    <input
                      type="text"
                      placeholder="Nombre"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Apellido"
                      value={apellido}
                      onChange={(e) => setApellido(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="Teléfono"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition-colors"
                    />
                  </>
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      document.getElementById('password-field')?.focus();
                    }
                  }}
                  autoComplete="off"
                  className="w-full px-4 py-3 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition-colors"
                />
                <div>
                  <div className="relative">
                    <input
                      id="password-field"
                      type={showPassword ? "text" : "password"}
                      placeholder="Contraseña"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (isRegister) setPasswordTouched(true);
                      }}
                      onBlur={() => isRegister && setPasswordTouched(true)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          e.stopPropagation();
                          if (isRegister) {
                            handleRegister();
                          } else {
                            handleEmailLogin();
                          }
                        }
                      }}
                      autoComplete="off"
                      data-lpignore="true"
                      data-form-type="other"
                      className="w-full px-4 py-3 pr-12 bg-zinc-800 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition-colors [&::-ms-reveal]:hidden [&::-webkit-textfield-decoration-container]:hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors z-10"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  
                  {isRegister && passwordTouched && (
                    <div className="mt-3 space-y-2 text-xs">
                      <p className="text-zinc-400 font-semibold">La contraseña debe contener:</p>
                      <div className="space-y-1">
                        <div className={`flex items-center gap-2 ${passwordValidation.minLength ? 'text-green-400' : 'text-zinc-500'}`}>
                          <span>{passwordValidation.minLength ? '✓' : '○'}</span>
                          <span>Mínimo 8 caracteres</span>
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasUpperCase ? 'text-green-400' : 'text-zinc-500'}`}>
                          <span>{passwordValidation.hasUpperCase ? '✓' : '○'}</span>
                          <span>Al menos 1 mayúscula</span>
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasNumber ? 'text-green-400' : 'text-zinc-500'}`}>
                          <span>{passwordValidation.hasNumber ? '✓' : '○'}</span>
                          <span>Al menos 1 número</span>
                        </div>
                        <div className={`flex items-center gap-2 ${passwordValidation.hasSpecialChar ? 'text-green-400' : 'text-zinc-500'}`}>
                          <span>{passwordValidation.hasSpecialChar ? '✓' : '○'}</span>
                          <span>Al menos 1 carácter especial (!@#$%^&*)</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (isRegister) {
                      handleRegister();
                    } else {
                      handleEmailLogin();
                    }
                  }}
                  disabled={loading || (isRegister && passwordTouched && !passwordValidation.isValid)}
                  className="w-full bg-rose-600 hover:bg-rose-700 disabled:bg-rose-600/50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  {loading ? (isRegister ? 'Registrando...' : 'Iniciando sesión...') : (isRegister ? 'Registrarse' : 'Iniciar Sesión')}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setEmail('');
                  setPassword('');
                  setName('');
                  setApellido('');
                  setTelefono('');
                  setError('');
                  setPasswordTouched(false);
                  setShowPassword(false);
                }}
                className="w-full text-zinc-400 text-sm hover:text-white transition-colors"
              >
                {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
              </button>
            </div>

            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-zinc-900 text-zinc-500 uppercase tracking-wider text-xs">
                  O
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('/cart')}
              className="w-full border border-white/10 text-zinc-400 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:border-white/30 hover:text-white transition-all"
            >
              Continuar como invitado
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Al continuar, aceptas nuestros términos de servicio y política de privacidad
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
