import { useState } from 'react';
import { useAuth } from '../../context/AuthContextSimple';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

function AdminDashboardSimple() {
  const { logout, user } = useAuth();
  
  // Estado mock para estadísticas generales del sistema
  const [estadisticas] = useState({
    totalUsuarios: 45,
    empleadosActivos: 8,
    turnosHoy: 24,
    turnosSemana: 156,
    ingresosMes: 12500
  });

  const [turnosRecientes] = useState([
    { id: 1, cliente: 'Ana López', empleado: 'María García', fecha: '2025-09-25', hora: '09:00', estado: 'completado' },
    { id: 2, cliente: 'Carlos Ruiz', empleado: 'Dr. López', fecha: '2025-09-25', hora: '10:30', estado: 'en-proceso' },
    { id: 3, cliente: 'Pedro Silva', empleado: 'María García', fecha: '2025-09-25', hora: '14:00', estado: 'confirmado' }
  ]);

  const [empleados] = useState([
    { id: 1, nombre: 'María García', especialidad: 'Consulta General', turnosHoy: 6, disponible: true },
    { id: 2, nombre: 'Dr. López', especialidad: 'Revisiones', turnosHoy: 4, disponible: true },
    { id: 3, nombre: 'Ana Martínez', especialidad: 'Tratamientos', turnosHoy: 5, disponible: false }
  ]);

  const crearTurno = () => {
    alert('Crear nuevo turno - funcionalidad próximamente');
  };

  const gestionarEmpleados = () => {
    alert('Gestión de empleados - funcionalidad próximamente');
  };

  const verReportes = () => {
    alert('Ver reportes detallados - funcionalidad próximamente');
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'completado': return 'text-green-600 bg-green-100';
      case 'confirmado': return 'text-blue-600 bg-blue-100';
      case 'en-proceso': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm shadow-2xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-4 rounded-xl shadow-2xl mr-4 transform hover:scale-105 transition-transform">
                <span className="text-2xl">👑</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  Panel de Administración
                </h1>
                <p className="text-sm text-gray-300 mt-1">
                  <span className="inline-flex items-center">
                    👋 Hola, <span className="font-semibold text-amber-400 mx-1">{user?.nombre || 'Administrador'}</span> 
                    | 📧 {user?.email}
                  </span>
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              onClick={logout}
              className="bg-red-500/10 border-red-400/30 text-red-400 hover:bg-red-500/20 hover:border-red-400 transition-all duration-300 shadow-lg hover:shadow-red-500/25"
            >
              🚪 Cerrar Sesión
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Estadísticas principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 border border-blue-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-200 text-sm font-medium mb-1">Total Usuarios</p>
                <p className="text-3xl font-bold">{estadisticas.totalUsuarios}</p>
                <p className="text-blue-300 text-xs mt-2">👥 +5 este mes</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-600 to-green-800 rounded-2xl p-6 text-white shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105 border border-emerald-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-200 text-sm font-medium mb-1">Empleados Activos</p>
                <p className="text-3xl font-bold">{estadisticas.empleadosActivos}</p>
                <p className="text-emerald-300 text-xs mt-2">👨‍💼 100% disponibles</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-2xl">👨‍💼</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 hover:scale-105 border border-amber-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm font-medium mb-1">Turnos Hoy</p>
                <p className="text-3xl font-bold">{estadisticas.turnosHoy}</p>
                <p className="text-amber-200 text-xs mt-2">📅 Día completo</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 border border-purple-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm font-medium mb-1">Turnos/Semana</p>
                <p className="text-3xl font-bold">{estadisticas.turnosSemana}</p>
                <p className="text-purple-300 text-xs mt-2">📊 +12% vs anterior</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 rounded-2xl p-6 text-white shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105 border border-emerald-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-200 text-sm font-medium mb-1">Ingresos/Mes</p>
                <p className="text-3xl font-bold">${estadisticas.ingresosMes}</p>
                <p className="text-emerald-300 text-xs mt-2">💰 Meta: 85%</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Turnos recientes */}
          <Card title="Turnos Recientes">
            <div className="space-y-4">
              {turnosRecientes.map((turno) => (
                <div key={turno.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-gray-900">{turno.cliente}</span>
                      <span className="text-gray-500">•</span>
                      <span className="text-sm text-gray-600">{turno.hora}</span>
                    </div>
                    <p className="text-xs text-gray-500">con {turno.empleado}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEstadoColor(turno.estado)}`}>
                    {turno.estado}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full">
                📋 Ver Todos los Turnos
              </Button>
            </div>
          </Card>

          {/* Estado de empleados */}
          <Card title="Empleados">
            <div className="space-y-4">
              {empleados.map((empleado) => (
                <div key={empleado.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">{empleado.nombre}</h3>
                    <p className="text-sm text-gray-600">{empleado.especialidad}</p>
                    <p className="text-xs text-gray-500">{empleado.turnosHoy} turnos hoy</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`w-3 h-3 rounded-full ${empleado.disponible ? 'bg-green-400' : 'bg-red-400'}`}></span>
                    <span className="text-sm text-gray-600">
                      {empleado.disponible ? 'Disponible' : 'Ocupado'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full" onClick={gestionarEmpleados}>
                👨‍💼 Gestionar Empleados
              </Button>
            </div>
          </Card>
        </div>

        {/* Acciones de administración */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-3 rounded-xl mr-3 shadow-lg">
                <span className="text-white text-lg">📋</span>
              </div>
              <h3 className="text-lg font-bold text-white">Gestión de Turnos</h3>
            </div>
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-700 hover:from-blue-700 hover:to-cyan-800 shadow-lg hover:shadow-xl transition-all duration-300" 
                onClick={crearTurno}
              >
                ➕ Crear Turno
              </Button>
              <Button variant="outline" className="w-full bg-blue-500/10 border-blue-400/30 text-blue-400 hover:bg-blue-500/20 hover:border-blue-400">
                📋 Gestionar Turnos
              </Button>
              <Button variant="outline" className="w-full bg-blue-500/10 border-blue-400/30 text-blue-400 hover:bg-blue-500/20 hover:border-blue-400">
                📅 Configurar Horarios
              </Button>
            </div>
          </div>
          
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-emerald-500/20 p-6 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-3 rounded-xl mr-3 shadow-lg">
                <span className="text-white text-lg">👥</span>
              </div>
              <h3 className="text-lg font-bold text-white">Usuarios del Sistema</h3>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full bg-emerald-500/10 border-emerald-400/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400">
                👤 Gestionar Usuarios
              </Button>
              <Button variant="outline" className="w-full bg-emerald-500/10 border-emerald-400/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400">
                ➕ Agregar Usuario
              </Button>
              <Button variant="outline" className="w-full bg-emerald-500/10 border-emerald-400/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-400">
                🔐 Permisos y Roles
              </Button>
            </div>
          </div>
          
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-purple-500/20 p-6 hover:border-purple-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-3 rounded-xl mr-3 shadow-lg">
                <span className="text-white text-lg">📊</span>
              </div>
              <h3 className="text-lg font-bold text-white">Reportes y Analytics</h3>
            </div>
            <div className="space-y-3">
              <Button variant="outline" className="w-full bg-purple-500/10 border-purple-400/30 text-purple-400 hover:bg-purple-500/20 hover:border-purple-400" onClick={verReportes}>
                📊 Ver Reportes
              </Button>
              <Button variant="outline" className="w-full bg-purple-500/10 border-purple-400/30 text-purple-400 hover:bg-purple-500/20 hover:border-purple-400">
                💰 Ingresos
              </Button>
              <Button variant="outline" className="w-full bg-purple-500/10 border-purple-400/30 text-purple-400 hover:bg-purple-500/20 hover:border-purple-400">
                📈 Estadísticas
              </Button>
            </div>
          </div>
          
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-amber-500/20 p-6 hover:border-amber-400/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-3 rounded-xl mr-3 shadow-lg">
                <span className="text-white text-lg">⚙️</span>
              </div>
              <h3 className="text-lg font-bold text-white">Sistema</h3>
            </div>
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-xl border border-emerald-400/20">
                <span className="text-sm font-medium text-gray-300">Frontend React</span>
                <span className="text-emerald-400 font-semibold text-sm">✅ funcionando</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-xl border border-blue-400/20">
                <span className="text-sm font-medium text-gray-300">Autenticación</span>
                <span className="text-blue-400 font-semibold text-sm">✅ activo</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-xl border border-purple-400/20">
                <span className="text-sm font-medium text-gray-300">Rutas protegidas</span>
                <span className="text-purple-400 font-semibold text-sm">✅</span>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-amber-500/10 border-amber-400/30 text-amber-400 hover:bg-amber-500/20 hover:border-amber-400">
              ⚙️ Configuración Avanzada
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardSimple;