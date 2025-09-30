import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();

  // Si está cargando, mostrar una pantalla de carga
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario, redirigir al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si hay roles específicos permitidos, verificar si el usuario los tiene
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
    // Redirigir al dashboard apropiado según el rol del usuario
    const redirectPath = getRoleRedirectPath(user.rol);
    return <Navigate to={redirectPath} replace />;
  }

  // Si todo está bien, renderizar el componente hijo
  return children;
}

// Función para obtener la ruta de redirección según el rol
function getRoleRedirectPath(role) {
  switch (role) {
    case 'admin':
      return '/admin';
    case 'empleado':
      return '/empleado';
    case 'usuario':
      return '/usuario';
    default:
      return '/login';
  }
}

export default ProtectedRoute;