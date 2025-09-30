const jwt = require('jsonwebtoken');

// Middleware para verificar JWT
const verificarToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log('🔍 Debug Auth - Headers:', { 
            authorization: authHeader ? authHeader.substring(0, 30) + '...' : 'null',
            'content-type': req.headers['content-type']
        });
        
        if (!authHeader) {
            console.log('❌ No se encontró header de autorización');
            return res.status(401).json({
                error: 'Token de acceso requerido'
            });
        }
        
        const token = authHeader.split(' ')[1]; // Bearer TOKEN
        
        if (!token) {
            console.log('❌ Token no encontrado después de Bearer');
            return res.status(401).json({
                error: 'Formato de token inválido'
            });
        }
        
        console.log('🔑 Verificando token...');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('✅ Token válido para usuario:', decoded.email, 'rol:', decoded.rol);
        req.usuario = decoded;
        next();
        
    } catch (error) {
        console.log('❌ Error al verificar token:', error.message);
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                error: 'Token expirado'
            });
        }
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                error: 'Token inválido'
            });
        }
        
        return res.status(500).json({
            error: 'Error al verificar token'
        });
    }
};

// Middleware para verificar roles
const verificarRol = (...rolesPermitidos) => {
    return (req, res, next) => {
        try {
            if (!req.usuario) {
                return res.status(401).json({
                    error: 'Token requerido'
                });
            }
            
            if (!rolesPermitidos.includes(req.usuario.rol)) {
                return res.status(403).json({
                    error: 'No tiene permisos para acceder a este recurso'
                });
            }
            
            next();
        } catch (error) {
            return res.status(500).json({
                error: 'Error al verificar permisos'
            });
        }
    };
};

// Middleware opcional para verificar token (no arroja error si no existe)
const verificarTokenOpcional = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (!authHeader) {
            req.usuario = null;
            return next();
        }
        
        const token = authHeader.split(' ')[1];
        
        if (!token) {
            req.usuario = null;
            return next();
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;
        next();
        
    } catch (error) {
        req.usuario = null;
        next();
    }
};

module.exports = {
    verificarToken,
    verificarRol,
    verificarTokenOpcional
};