import { useState } from 'react';
import { useAuth } from '../../context/AuthContextSimple';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

function UsuarioDashboardSimple() {
  const { logout, user } = useAuth();
  
  // Estado mock para historial de turnos del usuario
  const [misTurnos] = useState([
    { id: 1, fecha: '2025-09-28', hora: '10:00', servicio: 'Consulta General', empleado: 'María García', estado: 'confirmado' },
    { id: 2, fecha: '2025-09-25', hora: '15:30', servicio: 'Revisión', empleado: 'Dr. López', estado: 'completado' },
    { id: 3, fecha: '2025-09-22', hora: '09:00', servicio: 'Tratamiento', empleado: 'María García', estado: 'completado' },
  ]);

  const [proximoTurno] = useState({
    fecha: '2025-09-28',
    hora: '10:00',
    servicio: 'Consulta General',
    empleado: 'María García',
    direccion: 'Consultorio 2, Planta Baja'
  });

  const [estadisticas] = useState({
    turnosCompletados: 15,
    proximasCitas: 2,
    historialTotal: 17
  });

  const solicitarTurno = () => {
    alert('Funcionalidad de solicitar turno - próximamente');
  };

  const cancelarTurno = (id) => {
    alert(`Turno #${id} cancelado`);
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'completado': return 'text-green-600 bg-green-100';
      case 'confirmado': return 'text-blue-600 bg-blue-100';
      case 'cancelado': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-xl shadow-lg mr-4 transform hover:scale-105 transition-transform">
                <span className="text-2xl">👤</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Panel de Usuario
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="inline-flex items-center">
                    👋 Hola, <span className="font-semibold text-green-600 mx-1">{user?.nombre || 'Usuario'}</span> 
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
        {/* Próximo turno destacado */}
        {proximoTurno && (
          <div className="relative mb-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="flex items-center mb-4">
                    <div className="bg-white/20 p-3 rounded-xl mr-4">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h2 className="text-2xl font-bold">Tu Próximo Turno</h2>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <span className="text-3xl font-bold mr-3">{proximoTurno.fecha}</span>
                      <span className="text-2xl font-semibold bg-white/20 px-4 py-2 rounded-xl">
                        {proximoTurno.hora}
                      </span>
                    </div>
                    <p className="text-xl text-green-100 flex items-center">
                      <span className="mr-2">🏥</span>
                      {proximoTurno.servicio}
                    </p>
                    <p className="text-green-100 flex items-center">
                      <span className="mr-2">👨‍⚕️</span>
                      {proximoTurno.empleado}
                    </p>
                    <p className="text-green-200 flex items-center">
                      <span className="mr-2">📍</span>
                      {proximoTurno.direccion}
                    </p>
                  </div>
                </div>
                <div className="text-right space-y-3">
                  <Button className="bg-white/10  text-green-600 hover:bg-white/20 font-semibold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                    ✅ Confirmar Asistencia
                  </Button>
                  <Button variant="outline" className="block bg-white/10 border-white/30 text-white hover:bg-white/20 px-6 py-3">
                    🔄 Reagendar
                  </Button>
                  <Button variant="outline" className="block bg-white/10 border-white/30 text-white hover:bg-white/20 px-6 py-3">
                    📱 Recordatorio
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Estadísticas del usuario */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Turnos Completados</p>
                <p className="text-3xl font-bold">{estadisticas.turnosCompletados}</p>
                <p className="text-green-200 text-xs mt-2">🏆 ¡Excelente historial!</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Próximas Citas</p>
                <p className="text-3xl font-bold">{estadisticas.proximasCitas}</p>
                <p className="text-blue-200 text-xs mt-2">🗓️ Bien organizado</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Total Historial</p>
                <p className="text-3xl font-bold">{estadisticas.historialTotal}</p>
                <p className="text-purple-200 text-xs mt-2">📈 Cliente frecuente</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Historial de turnos */}
          <Card title="Mi Historial de Turnos">
            <div className="space-y-4">
              {misTurnos.map((turno) => (
                <div key={turno.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-gray-900">{turno.fecha}</span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-600">{turno.hora}</span>
                    </div>
                    <p className="text-sm text-gray-700">{turno.servicio}</p>
                    <p className="text-xs text-gray-500">con {turno.empleado}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getEstadoColor(turno.estado)}`}>
                      {turno.estado}
                    </span>
                    {turno.estado === 'confirmado' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => cancelarTurno(turno.id)}
                        className="text-red-600 hover:bg-red-50"
                      >
                        Cancelar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full">
                📋 Ver Historial Completo
              </Button>
            </div>
          </Card>

          {/* Acciones disponibles */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="bg-white/20 p-3 rounded-xl mr-3">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-bold">Solicitar Nuevo Turno</h3>
              </div>
              <p className="text-green-100 mb-6">
                Agenda tu próxima cita de manera rápida y sencilla
              </p>
              <Button 
                onClick={solicitarTurno}
                className="w-full bg-white text-green-600 hover:bg-green-50 font-bold py-3 shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
              >
                📅 Solicitar Turno Ahora
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  🕐 Horarios
                </Button>
                <Button variant="outline" size="sm" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  👨‍⚕️ Profesionales
                </Button>
              </div>
            </div>

            <Card title="Mi Perfil">
              <div className="space-y-3">
                <Button variant="outline" className="w-full">
                  👤 Editar Perfil
                </Button>
                <Button variant="outline" className="w-full">
                  📞 Actualizar Contacto
                </Button>
                <Button variant="outline" className="w-full">
                  🔔 Configurar Notificaciones
                </Button>
              </div>
            </Card>

            <Card title="Estado del Sistema">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Frontend React</span>
                  <span className="text-green-600">✅ funcionando</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Sistema de autenticación</span>
                  <span className="text-green-600">✅ activo</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Rutas protegidas por rol</span>
                  <span className="text-green-600">✅</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UsuarioDashboardSimple;