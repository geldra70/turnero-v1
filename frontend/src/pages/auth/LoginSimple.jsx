import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContextSimple';

function LoginSimple() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login, loading, user } = useAuth();
  const navigate = useNavigate();

  // Si ya está logueado, redirigir según el rol
  useEffect(() => {
    if (user) {
      switch (user.rol) {
        case 'admin':
          navigate('/admin');
          break;
        case 'empleado':
          navigate('/empleado');
          break;
        case 'usuario':
          navigate('/usuario');
          break;
        default:
          navigate('/usuario');
          break;
      }
    }
  }, [user, navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Limpiar error al escribir
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      // La redirección se maneja en el useEffect
    } else {
      setError(result.error || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="text-center text-2xl md:text-3xl font-bold text-white">
            😶‍🌫️ Sistema Turnero
          </h2>
          <p className="mt-1 text-center text-sm text-blue-100">
            Inicia sesión en tu cuenta
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="tu@email.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Contraseña"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {loading ? 'Iniciando...' : 'Iniciar Sesión'}
              </button>
            </div>
          </form>
          
          <div className="mt-4 border-t pt-4">
            <p className="text-sm text-gray-600 text-center">Usuarios de prueba:</p>
            <div className="mt-2 text-xs text-gray-500 grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-2">
              <p>• admin@test.com / 123456</p>
              <p>• empleado@test.com / 123456</p>
              <p>• usuario@test.com / 123456</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginSimple;