// ========================================
// CONTEXTO DE AUTENTICACIÓN - TURNERO NEWWABE
// ========================================
// Este contexto maneja el estado global de autenticación en toda la aplicación
// Proporciona funciones para login, logout, verificación de tokens y estado del usuario
// Se conecta con el servicio de autenticación para comunicarse con el backend

import { createContext, useContext, useState, useEffect } from 'react';
import AuthService from '../services/authService';

// Crear el contexto de autenticación
const AuthContext = createContext();

/**
 * AuthProvider - Proveedor del contexto de autenticación
 * Envuelve toda la aplicación para proporcionar estado de auth global
 */
export function AuthProvider({ children }) {
  // Estado del usuario autenticado (null si no está logueado)
  const [user, setUser] = useState(null);
  // Estado de carga para mostrar spinners durante auth
  const [loading, setLoading] = useState(true);

  // ========================================
  // INICIALIZACIÓN DE AUTENTICACIÓN
  // ========================================
  // Verificar si hay un usuario guardado al cargar la app
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Verificar si hay token en localStorage
        if (AuthService.isAuthenticated()) {
          // Verificar que el token siga siendo válido con el backend
          const result = await AuthService.verificarToken();
          if (result.success) {
            // Token válido: establecer usuario en el estado
            setUser(result.data.usuario);
          } else {
            // Token inválido: limpiar localStorage
            await AuthService.logout();
          }
        }
      } catch (error) {
        console.error('Error al inicializar autenticación:', error);
        // En caso de error, limpiar cualquier dato de auth
        await AuthService.logout();
      } finally {
        // Siempre terminar el estado de carga
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // ========================================
  // FUNCIÓN DE LOGIN
  // ========================================
  const login = async (email, password) => {
    try {
      setLoading(true);
      // Llamar al servicio de autenticación
      const result = await AuthService.login(email, password);
      
      if (result.success) {
        setUser(result.data.usuario);
        return { success: true };
      } else {
        return { 
          success: false, 
          error: result.error 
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

  // Función de registro
  const registro = async (userData) => {
    try {
      setLoading(true);
      const result = await AuthService.registro(userData);
      
      if (result.success) {
        setUser(result.data.usuario);
        return { success: true };
      } else {
        return { 
          success: false, 
          error: result.error 
        };
      }
    } catch (error) {
      console.error('Error en registro:', error);
      return { 
        success: false, 
        error: 'Error interno del sistema' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Función de logout
  const logout = async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error('Error en logout:', error);
    } finally {
      setUser(null);
    }
  };

  // Verificar si el usuario tiene un rol específico
  const hasRole = (role) => {
    return user?.rol === role;
  };

  // Verificar roles específicos
  const isAdmin = () => hasRole('admin');
  const isEmployee = () => hasRole('empleado');
  const isUser = () => hasRole('usuario');

  // Actualizar perfil del usuario
  const updateProfile = async () => {
    try {
      const result = await AuthService.obtenerPerfil();
      if (result.success) {
        setUser(result.data.usuario);
        return { success: true };
      } else {
        return { 
          success: false, 
          error: result.error 
        };
      }
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      return { 
        success: false, 
        error: 'Error interno del sistema' 
      };
    }
  };

  const value = {
    user,
    login,
    registro,
    logout,
    hasRole,
    isAdmin,
    isEmployee,
    isUser,
    updateProfile,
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
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}