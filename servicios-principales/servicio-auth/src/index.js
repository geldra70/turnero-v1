// ========================================
// SERVICIO DE AUTENTICACIÓN - TURNERO NEWWABE
// ========================================
// Este servicio maneja toda la autenticación y autorización del sistema
// Incluye registro, login, validación de tokens JWT y protección de rutas

const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); // Seguridad HTTP headers
const rateLimit = require('express-rate-limit'); // Limitador de requests
require('dotenv').config(); // Variables de entorno

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// ========================================
// CONFIGURACIÓN DE SEGURIDAD
// ========================================

// Helmet: protege contra vulnerabilidades web comunes
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS: permite requests desde el frontend
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'], // URLs del frontend
    credentials: true, // Permite cookies/auth headers
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// ========================================
// RATE LIMITING - PROTECCIÓN CONTRA ATAQUES
// ========================================

// Rate limiting general: 100 requests por 15 minutos por IP
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // límite de 100 requests por ventana de tiempo
    message: {
        error: 'Demasiadas solicitudes desde esta IP, intente de nuevo más tarde.'
    }
});
app.use('/api/', limiter);

// Rate limiting específico para autenticación: más restrictivo
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5, // límite de 5 intentos de login por 15 minutos
    message: {
        error: 'Demasiados intentos de autenticación, intente de nuevo más tarde.'
    }
});

// ========================================
// MIDDLEWARE DE PARSEO Y RUTAS
// ========================================

// Middleware para parsear JSON con límite de tamaño
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rutas de autenticación con rate limiting específico
app.use('/api/auth', authLimiter, authRoutes);

// ========================================
// RUTA DE SALUD DEL SERVICIO
// ========================================
// Permite verificar que el servicio está funcionando correctamente
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'servicio-auth',
        timestamp: new Date().toISOString()
    });
});

// ========================================
// MANEJO DE ERRORES
// ========================================

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        path: req.originalUrl
    });
});

// Manejo global de errores del servidor
app.use((error, req, res, next) => {
    console.error('Error:', error);
    
    // Error de validación de datos
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            error: 'Error de validación',
            details: error.message
        });
    }
    
    // Token JWT inválido
    if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
            error: 'Token inválido'
        });
    }
    
    // Token JWT expirado
    if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
            error: 'Token expirado'
        });
    }
    
    // Error genérico del servidor
    res.status(500).json({
        error: 'Error interno del servidor'
    });
});

// ========================================
// INICIO DEL SERVIDOR
// ========================================
app.listen(PORT, () => {
    console.log(`🚀 Servicio de autenticación ejecutándose en puerto ${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/health`);
    console.log(`🔐 Auth endpoints: http://localhost:${PORT}/api/auth`);
});

module.exports = app;