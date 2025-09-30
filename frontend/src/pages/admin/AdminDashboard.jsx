// Importamos el hook de autenticación para acceder a datos del usuario
import { useAuth } from '../../context/AuthContext';
// Importamos componentes reutilizables del sistema de diseño
import { Button, Card } from '../../components/common';
/**
 * AdminDashboard - Panel principal para administradores del sistema de turnos
 * Este componente muestra estadísticas clave y opciones de gestión
 */
function AdminDashboard() {
  // Extraemos datos del usuario autenticado y función de logout del contexto
  const { user, logout } = useAuth();

  // Manejador para cerrar sesión del administrador
  const handleLogout = () => {
    logout();
  };

  return (
    // Layout principal con fondo gris claro
    <div className="min-h-screen bg-gray-100">
      {/* Header/Barra superior con título y opciones de usuario */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Panel Administrativo</h1>
            {/* Sección del usuario con nombre y botón de logout */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">{user?.name}</span>
              <Button 
                variant="danger"
                onClick={handleLogout}
              >
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido principal del dashboard */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Grid de estadísticas principales - 3 columnas en desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Estadística de turnos del día */}
            <Card>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {/* Ícono azul con "T" para Turnos */}
                  <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                    <span className="text-white font-bold">T</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Turnos Hoy
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      12
                    </dd>
                  </dl>
                </div>
              </div>
            </Card>

            {/* Card 2: Estadística de ingresos mensuales */}
            <Card>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {/* Ícono verde con "$" para Ingresos */}
                  <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                    <span className="text-white font-bold">$</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Ingresos del Mes
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      $25,000
                    </dd>
                  </dl>
                </div>
              </div>
            </Card>

            {/* Card 3: Estadística de usuarios activos */}
            <Card>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {/* Ícono morado con "U" para Usuarios */}
                  <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                    <span className="text-white font-bold">U</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Usuarios Activos
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      156
                    </dd>
                  </dl>
                </div>
              </div>
            </Card>
          </div>

          {/* Sección de navegación/acciones principales */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card clickeable para gestión de turnos */}
            <Card clickable hover className="text-center">
              <h3 className="text-lg font-medium text-blue-600">Gestionar Turnos</h3>
              <p className="text-sm mt-2 text-gray-600">Ver y administrar turnos</p>
            </Card>
            
            {/* Card clickeable para gestión de empleados */}
            <Card clickable hover className="text-center">
              <h3 className="text-lg font-medium text-green-600">Empleados</h3>
              <p className="text-sm mt-2 text-gray-600">Gestionar empleados</p>
            </Card>
            
            {/* Card clickeable para configuración de servicios */}
            <Card clickable hover className="text-center">
              <h3 className="text-lg font-medium text-purple-600">Servicios</h3>
              <p className="text-sm mt-2 text-gray-600">Configurar servicios</p>
            </Card>
            
            {/* Card clickeable para reportes y estadísticas */}
            <Card clickable hover className="text-center">
              <h3 className="text-lg font-medium text-orange-600">Reportes</h3>
              <p className="text-sm mt-2 text-gray-600">Ver estadísticas</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;