import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Usuarios de prueba (igual que AuthContextSimple)
const MOCK_USERS = {
  'admin@test.com': { 
    id: 1, 
    email: 'admin@test.com', 
    password: '123456', 
    rol: 'admin', 
    nombre: 'Administrador',
    apellido: 'Sistema'
  },
  'empleado@test.com': { 
    id: 2, 
    email: 'empleado@test.com', 
    password: '123456', 
    rol: 'empleado', 
    nombre: 'María',
    apellido: 'García'
  },
  'usuario@test.com': { 
    id: 3, 
    email: 'usuario@test.com', 
    password: '123456', 
    rol: 'usuario', 
    nombre: 'Juan',
    apellido: 'Pérez'
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Verificar si hay un usuario guardado al cargar la app
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Función de login que simula obtener un token
  const login = async (email, password) => {
    try {
      setLoading(true);
      
      const mockUser = MOCK_USERS[email];
      
      if (mockUser && mockUser.password === password) {
        // Simular un token JWT (en realidad solo un string)
        const fakeToken = `jwt_token_${mockUser.id}_${Date.now()}`;
        
        const userData = { 
          id: mockUser.id, 
          email: mockUser.email, 
          rol: mockUser.rol, 
          nombre: mockUser.nombre,
          apellido: mockUser.apellido
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', fakeToken); // Guardar token fake para que funcione el código
        
        return { success: true };
      } else {
        return { 
          success: false, 
          error: 'Email o contraseña incorrectos' 
        };
      }
    } catch (error) {
      console.error('Error en login:', error);
      return { 
        success: false, 
        error: 'Error interno del sistema' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Función de logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  // Verificar si el usuario tiene un rol específico
  const hasRole = (role) => {
    return user?.rol === role;
  };

  // Verificar roles específicos
  const isAdmin = () => hasRole('admin');
  const isEmployee = () => hasRole('empleado');
  const isUser = () => hasRole('usuario');

  const value = {
    user,
    login,
    logout,
    hasRole,
    isAdmin,
    isEmployee,
    isUser,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}