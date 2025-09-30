import { useState } from 'react';
import { useAuth } from '../../context/AuthContextSimple';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

function EmpleadoDashboardSimple() {
  const { logout, user } = useAuth();
  
  // Estado mock para turnos del empleado
  const [turnos] = useState([
    { id: 1, cliente: 'Ana López', hora: '09:00', servicio: 'Consulta General', estado: 'pendiente' },
    { id: 2, cliente: 'Carlos Ruiz', hora: '10:30', servicio: 'Revisión', estado: 'completado' },
    { id: 3, cliente: 'María Fernández', hora: '14:00', servicio: 'Tratamiento', estado: 'pendiente' },
    { id: 4, cliente: 'Pedro Silva', hora: '15:30', servicio: 'Consulta', estado: 'en-proceso' }
  ]);

  const [estadisticas] = useState({
    turnosHoy: 12,
    completados: 8,
    pendientes: 4,
    horasDisponibles: 6
  });

  const marcarCompletado = (id) => {
    alert(`Turno #${id} marcado como completado`);
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'completado': return 'text-green-600 bg-green-100';
      case 'pendiente': return 'text-orange-600 bg-orange-100';
      case 'en-proceso': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div style={{background: 'linear-gradient(to bottom right, rgb(239 246 255), rgb(238 242 255), rgb(250 245 255))'}} className="min-h-screen">
      {/* Header con fondo degradado */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-xl shadow-lg mr-4 transform hover:scale-105 transition-transform">
                <span className="text-2xl">👨‍💼</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Panel de Empleado
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="inline-flex items-center">
                    👋 Hola, <span className="font-semibold text-blue-600 mx-1">{user?.nombre || 'Empleado'}</span> 
                    | 📧 {user?.email}
                  </span>
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={logout}
              className="bg-white/70 hover:bg-red-50 border-red-200 hover:border-red-300 hover:text-red-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              🚪 Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Citas de Hoy</p>
                <p className="text-3xl font-bold">{estadisticas.turnosHoy}</p>
                <p className="text-blue-200 text-xs mt-2">📈 +2 vs ayer</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Completadas</p>
                <p className="text-3xl font-bold">{estadisticas.completados}</p>
                <p className="text-green-200 text-xs mt-2">🎯 67% del día</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Pendientes</p>
                <p className="text-3xl font-bold">{estadisticas.pendientes}</p>
                <p className="text-orange-200 text-xs mt-2">⚡ Próxima: 15:30</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">⏳</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Horas Libres</p>
                <p className="text-3xl font-bold">{estadisticas.horasDisponibles}</p>
                <p className="text-purple-200 text-xs mt-2">💼 Tiempo para admin</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">🕐</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de turnos */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 mb-8">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl mr-4">
              <span className="text-white text-lg">📋</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Mis Turnos de Hoy</h2>
          </div>
          <div className="space-y-4">
            {turnos.map((turno) => (
              <div key={turno.id} className="group bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl p-5 hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">{turno.hora}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{turno.cliente}</h3>
                      <p className="text-gray-600 flex items-center mt-1">
                        <span className="mr-2">🏥</span>
                        {turno.servicio}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${getEstadoColor(turno.estado)}`}>
                      {turno.estado === 'pendiente' && '⏳ '}
                      {turno.estado === 'completado' && '✅ '}
                      {turno.estado === 'en-proceso' && '🔄 '}
                      {turno.estado}
                    </span>
                    {turno.estado !== 'completado' && (
                      <Button 
                        size="sm" 
                        onClick={() => marcarCompletado(turno.id)}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        ✓ Completar
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg mr-3">
                <span className="text-white">⚡</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Acciones Rápidas</h3>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all duration-300">
                📋 Ver Todos los Turnos
              </Button>
              <Button variant="outline" className="w-full hover:bg-blue-50 border-blue-200 hover:border-blue-300 transition-all duration-300">
                ⏰ Configurar Horarios
              </Button>
              <Button variant="outline" className="w-full hover:bg-purple-50 border-purple-200 hover:border-purple-300 transition-all duration-300">
                📊 Mis Estadísticas
              </Button>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-2 rounded-lg mr-3">
                <span className="text-white">🛠️</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Herramientas</h3>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full hover:bg-green-50 border-green-200 hover:border-green-300 transition-all duration-300">
                💬 Notas de Clientes
              </Button>
              <Button variant="outline" className="w-full hover:bg-yellow-50 border-yellow-200 hover:border-yellow-300 transition-all duration-300">
                📞 Contactar Cliente
              </Button>
              <Button variant="outline" className="w-full hover:bg-orange-50 border-orange-200 hover:border-orange-300 transition-all duration-300">
                🔄 Reagendar Cita
              </Button>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-emerald-400 to-green-500 p-2 rounded-lg mr-3">
                <span className="text-white">🟢</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Estado del Sistema</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50/80 rounded-xl border border-green-200">
                <span className="text-sm font-medium text-gray-700">Frontend React</span>
                <span className="text-green-600 font-semibold text-sm">✅ funcionando</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50/80 rounded-xl border border-blue-200">
                <span className="text-sm font-medium text-gray-700">Autenticación</span>
                <span className="text-blue-600 font-semibold text-sm">✅ activo</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50/80 rounded-xl border border-purple-200">
                <span className="text-sm font-medium text-gray-700">Rutas protegidas</span>
                <span className="text-purple-600 font-semibold text-sm">✅</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmpleadoDashboardSimple;