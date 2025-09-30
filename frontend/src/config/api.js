// Configuración de la API

// URL base del backend
export const API_CONFIG = {
    // URL base para todos los servicios
    BASE_URL: 'http://localhost:3001',
    
    // URLs específicas de cada servicio
    AUTH_SERVICE: 'http://localhost:3001/api/auth',
    
    // Timeouts
    DEFAULT_TIMEOUT: 10000,
    
    // Headers por defecto
    DEFAULT_HEADERS: {
        'Content-Type': 'application/json'
    }
};

// Configuración para desarrollo local
export const DEV_CONFIG = {
    ...API_CONFIG,
    // Logs más detallados en desarrollo
    DEBUG: true
};

// Configuración para producción
export const PROD_CONFIG = {
    ...API_CONFIG,
    BASE_URL: process.env.REACT_APP_API_BASE_URL || 'https://api.turnero.com',
    AUTH_SERVICE: process.env.REACT_APP_AUTH_SERVICE_URL || 'https://api.turnero.com/api/auth',
    DEBUG: false
};

// Exportar configuración según el entorno
const config = process.env.NODE_ENV === 'production' ? PROD_CONFIG : DEV_CONFIG;

export default config;