import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContextHybrid'
import LoginSimple from './pages/auth/LoginSimple'
import AdminDashboardSimple from './pages/admin/AdminDashboardSimple'
import EmpleadoDashboardSimple from './pages/employee/EmpleadoDashboardSimple'
import UsuarioDashboardSimple from './pages/user/UsuarioDashboardSimple'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Ruta por defecto redirige al login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Rutas de autenticación */}
          <Route path="/login" element={<LoginSimple />} />
          
          {/* Rutas de dashboards */}
          <Route path="/admin" element={<AdminDashboardSimple />} />
          <Route path="/empleado" element={<EmpleadoDashboardSimple />} />
          <Route path="/usuario" element={<UsuarioDashboardSimple />} />
          
          {/* Ruta 404 - cualquier ruta no encontrada */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App
