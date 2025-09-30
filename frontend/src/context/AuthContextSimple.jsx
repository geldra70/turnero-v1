import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Usuarios de prueba simples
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

  // Función de login simple
  const login = async (email, password) => {
    try {
      setLoading(true);
      
      const mockUser = MOCK_USERS[email];
      
      if (mockUser && mockUser.password === password) {
        const userData = { 
          id: mockUser.id, 
          email: mockUser.email, 
          rol: mockUser.rol, 
          nombre: mockUser.nombre,
          apellido: mockUser.apellido
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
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
    // Forzar recarga para volver al login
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

// Hook personalizado para usar el contexto
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  
  return context;
}