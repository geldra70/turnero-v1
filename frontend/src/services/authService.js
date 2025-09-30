import axios from 'axios';
import config from '../config/api';

// Configuración base de la API
const API_BASE_URL = config.AUTH_SERVICE;

// Crear instancia de axios con configuración por defecto
const authAPI = axios.create({
    baseURL: API_BASE_URL,
    headers: config.DEFAULT_HEADERS,
    timeout: config.DEFAULT_TIMEOUT
});

// Interceptor para agregar el token automáticamente a las peticiones
authAPI.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar respuestas y errores
authAPI.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Si el token expiró y tenemos un refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                try {
                    const response = await authAPI.post('/refresh', { 
                        refreshToken 
                    });
                    
                    const { token, refreshToken: newRefreshToken } = response.data;
                    localStorage.setItem('token', token);
                    localStorage.setItem('refreshToken', newRefreshToken);
                    
                    // Reintentar la petición original
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return authAPI(originalRequest);
                } catch (refreshError) {
                    // Si el refresh falló, limpiar tokens y redirigir al login
                    localStorage.removeItem('token');
                    localStorage.removeItem('refreshToken');
                    localStorage.removeItem('usuario');
                    window.location.href = '/login';
                }
            }
        }
        
        return Promise.reject(error);
    }
);

class AuthService {
    
    // Login
    static async login(email, password) {
        try {
            const response = await authAPI.post('/login', {
                email,
                password
            });
            
            const { token, refreshToken, usuario } = response.data;
            
            // Guardar en localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('usuario', JSON.stringify(usuario));
            
            return {
                success: true,
                data: {
                    token,
                    refreshToken,
                    usuario
                }
            };
        } catch (error) {
            console.error('Error en login:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Error al iniciar sesión'
            };
        }
    }
    
    // Registro
    static async registro(userData) {
        try {
            const response = await authAPI.post('/registro', userData);
            
            const { token, refreshToken, usuario } = response.data;
            
            // Guardar en localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('usuario', JSON.stringify(usuario));
            
            return {
                success: true,
                data: {
                    token,
                    refreshToken,
                    usuario
                }
            };
        } catch (error) {
            console.error('Error en registro:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Error al registrar usuario'
            };
        }
    }
    
    // Verificar token
    static async verificarToken() {
        try {
            const response = await authAPI.get('/verificar');
            const { usuario } = response.data;
            
            // Actualizar usuario en localStorage
            localStorage.setItem('usuario', JSON.stringify(usuario));
            
            return {
                success: true,
                data: { usuario }
            };
        } catch (error) {
            console.error('Error al verificar token:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Token inválido'
            };
        }
    }
    
    // Obtener perfil
    static async obtenerPerfil() {
        try {
            const response = await authAPI.get('/perfil');
            const { usuario } = response.data;
            
            return {
                success: true,
                data: { usuario }
            };
        } catch (error) {
            console.error('Error al obtener perfil:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Error al obtener perfil'
            };
        }
    }
    
    // Logout
    static async logout() {
        try {
            await authAPI.post('/logout');
        } catch (error) {
            console.error('Error en logout:', error);
        } finally {
            // Limpiar localStorage siempre
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('usuario');
        }
    }
    
    // Renovar token
    static async renovarToken() {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (!refreshToken) {
                throw new Error('No hay refresh token');
            }
            
            const response = await authAPI.post('/refresh', {
                refreshToken
            });
            
            const { token, refreshToken: newRefreshToken } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('refreshToken', newRefreshToken);
            
            return {
                success: true,
                data: { token, refreshToken: newRefreshToken }
            };
        } catch (error) {
            console.error('Error al renovar token:', error);
            return {
                success: false,
                error: error.response?.data?.error || 'Error al renovar token'
            };
        }
    }
    
    // Obtener usuario del localStorage
    static getUsuarioLocal() {
        try {
            const usuario = localStorage.getItem('usuario');
            return usuario ? JSON.parse(usuario) : null;
        } catch (error) {
            console.error('Error al obtener usuario del localStorage:', error);
            return null;
        }
    }
    
    // Verificar si el usuario está autenticado
    static isAuthenticated() {
        const token = localStorage.getItem('token');
        const usuario = this.getUsuarioLocal();
        return !!(token && usuario);
    }
    
    // Obtener token del localStorage
    static getToken() {
        return localStorage.getItem('token');
    }
    
    // Verificar rol del usuario
    static hasRole(rol) {
        const usuario = this.getUsuarioLocal();
        return usuario?.rol === rol;
    }
    
    // Verificar si es admin
    static isAdmin() {
        return this.hasRole('admin');
    }
    
    // Verificar si es empleado
    static isEmpleado() {
        return this.hasRole('empleado');
    }
    
    // Verificar si es usuario
    static isUsuario() {
        return this.hasRole('usuario');
    }
}

export default AuthService;