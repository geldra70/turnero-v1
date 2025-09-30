const jwt = require('jsonwebtoken');

// Generar token JWT
const generarToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '24h'
    });
};

// Generar refresh token
const generarRefreshToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
    });
};

// Verificar token
const verificarToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw error;
    }
};

// Decodificar token sin verificar (para debug)
const decodificarToken = (token) => {
    return jwt.decode(token);
};

module.exports = {
    generarToken,
    generarRefreshToken,
    verificarToken,
    decodificarToken
};