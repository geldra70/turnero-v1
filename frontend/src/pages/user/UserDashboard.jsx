import { useAuth } from '../../context/AuthContext';
import { Button, Card } from '../../components/common';

function UserDashboard() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Mis Turnos</h1>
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

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Botón para nuevo turno */}
          <div className="mb-6">
            <Button variant="primary" size="lg">
              Reservar Nuevo Turno
            </Button>
          </div>

          {/* Turnos próximos */}
          <Card 
            title="Próximos Turnos" 
            subtitle="Tus citas programadas"
            className="mb-6"
            padding="none"
          >
            <ul className="divide-y divide-gray-200">
              <li className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                        <span className="text-white font-medium text-sm">25</span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        Corte de Cabello
                      </div>
                      <div className="text-sm text-gray-500">
                        25 de Septiembre, 2025 - 14:30 hs
                      </div>
                      <div className="text-sm text-gray-500">
                        Con: Juan Pérez
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                      Modificar
                    </button>
                    <button className="text-red-600 hover:text-red-900 text-sm font-medium">
                      Cancelar
                    </button>
                  </div>
                </div>
              </li>
              <li className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                        <span className="text-white font-medium text-sm">28</span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        Manicura
                      </div>
                      <div className="text-sm text-gray-500">
                        28 de Septiembre, 2025 - 10:00 hs
                      </div>
                      <div className="text-sm text-gray-500">
                        Con: María García
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                      Modificar
                    </button>
                    <button className="text-red-600 hover:text-red-900 text-sm font-medium">
                      Cancelar
                    </button>
                  </div>
                </div>
              </li>
            </ul>
          </Card>

          {/* Historial */}
          <Card 
            title="Historial de Turnos"
            subtitle="Tus citas anteriores"
            padding="none"
          >
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Historial de Turnos
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Tus citas anteriores
              </p>
            </div>
            <ul className="divide-y divide-gray-200">
              <li className="px-6 py-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-gray-400 flex items-center justify-center">
                      <span className="text-white font-medium text-sm">20</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      Corte de Cabello
                    </div>
                    <div className="text-sm text-gray-500">
                      20 de Septiembre, 2025 - 16:00 hs - Completado
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;