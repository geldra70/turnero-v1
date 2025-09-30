// ========================================
// CONTROLADOR DE AUTENTICACIÓN - TURNERO NEWWABE
// ========================================
// Este controlador maneja todas las operaciones de autenticación:
// - Login y logout de usuarios
// - Registro de nuevos usuarios
// - Validación y renovación de tokens JWT
// - Gestión de perfiles de usuario

const Usuario = require('../models/Usuario');
const { generarToken, generarRefreshToken } = require('../utils/jwt');
const { 
    compararPassword, 
    hashearPassword,
    validarEmail,
    validarPassword,
    validarNombre,
    validarRol,
    sanitizarTexto
} = require('../utils/validaciones');

class AuthController {
    
    // ========================================
    // LOGIN - AUTENTICACIÓN DE USUARIOS
    // ========================================
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            
            // Validaciones básicas de entrada
            if (!email || !password) {
                return res.status(400).json({
                    error: 'Email y contraseña son requeridos'
                });
            }
            
            // Validar formato del email
            if (!validarEmail(email)) {
                return res.status(400).json({
                    error: 'Email inválido'
                });
            }
            
            // Buscar usuario en la base de datos
            const usuario = Usuario.buscarPorEmail(email);
            
            // Verificar si el usuario existe
            if (!usuario) {
                return res.status(401).json({
                    error: 'Credenciales inválidas'
                });
            }
            
            // Verificar si la cuenta está activa
            if (!usuario.activo) {
                return res.status(401).json({
                    error: 'Cuenta desactivada'
                });
            }
            
            // Verificar la contraseña hasheada
            const passwordValida = await compararPassword(password, usuario.password);
            
            if (!passwordValida) {
                return res.status(401).json({
                    error: 'Credenciales inválidas'
                });
            }
            
            // Actualizar último login
            Usuario.actualizarUltimoLogin(usuario.id);
            
            // Generar tokens
            const tokenPayload = {
                id: usuario.id,
                email: usuario.email,
                rol: usuario.rol,
                nombre: usuario.nombre
            };
            
            const token = generarToken(tokenPayload);
            const refreshToken = generarRefreshToken({ id: usuario.id });
            
            // Respuesta exitosa
            const usuarioRespuesta = Usuario.obtenerSinPassword(usuario);
            
            res.status(200).json({
                message: 'Login exitoso',
                usuario: usuarioRespuesta,
                token,
                refreshToken,
                expiresIn: process.env.JWT_EXPIRES_IN || '24h'
            });
            
        } catch (error) {
            console.error('Error en login:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
    
    // REGISTRO
    static async registro(req, res) {
        try {
            const { email, password, nombre, apellido, rol = 'usuario' } = req.body;
            
            // Validaciones
            if (!email || !password || !nombre || !apellido) {
                return res.status(400).json({
                    error: 'Email, contraseña, nombre y apellido son requeridos'
                });
            }
            
            if (!validarEmail(email)) {
                return res.status(400).json({
                    error: 'Email inválido'
                });
            }
            
            if (!validarPassword(password)) {
                return res.status(400).json({
                    error: 'La contraseña debe tener al menos 6 caracteres, una letra y un número'
                });
            }
            
            if (!validarNombre(nombre) || !validarNombre(apellido)) {
                return res.status(400).json({
                    error: 'Nombre y apellido deben tener entre 2 y 50 caracteres'
                });
            }
            
            if (!validarRol(rol)) {
                return res.status(400).json({
                    error: 'Rol inválido'
                });
            }
            
            // Verificar si el email ya existe
            if (Usuario.emailExiste(email)) {
                return res.status(400).json({
                    error: 'El email ya está registrado'
                });
            }
            
            // Hashear contraseña
            const passwordHasheada = await hashearPassword(password);
            
            // Crear usuario
            const nuevoUsuario = await Usuario.crear({
                email: sanitizarTexto(email),
                password: passwordHasheada,
                nombre: sanitizarTexto(nombre),
                apellido: sanitizarTexto(apellido),
                rol
            });
            
            // Generar tokens
            const tokenPayload = {
                id: nuevoUsuario.id,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol,
                nombre: nuevoUsuario.nombre
            };
            
            const token = generarToken(tokenPayload);
            const refreshToken = generarRefreshToken({ id: nuevoUsuario.id });
            
            // Respuesta exitosa
            const usuarioRespuesta = Usuario.obtenerSinPassword(nuevoUsuario);
            
            res.status(201).json({
                message: 'Usuario registrado exitosamente',
                usuario: usuarioRespuesta,
                token,
                refreshToken,
                expiresIn: process.env.JWT_EXPIRES_IN || '24h'
            });
            
        } catch (error) {
            console.error('Error en registro:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
    
    // VERIFICAR TOKEN
    static async verificarToken(req, res) {
        try {
            // El middleware ya verificó el token y agregó req.usuario
            const usuario = Usuario.buscarPorId(req.usuario.id);
            
            if (!usuario || !usuario.activo) {
                return res.status(401).json({
                    error: 'Token inválido'
                });
            }
            
            const usuarioRespuesta = Usuario.obtenerSinPassword(usuario);
            
            res.status(200).json({
                valid: true,
                usuario: usuarioRespuesta
            });
            
        } catch (error) {
            console.error('Error en verificar token:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
    
    // REFRESH TOKEN
    static async refreshToken(req, res) {
        try {
            const { refreshToken } = req.body;
            
            if (!refreshToken) {
                return res.status(400).json({
                    error: 'Refresh token requerido'
                });
            }
            
            // Verificar refresh token
            const { verificarToken } = require('../utils/jwt');
            const decoded = verificarToken(refreshToken);
            
            const usuario = Usuario.buscarPorId(decoded.id);
            
            if (!usuario || !usuario.activo) {
                return res.status(401).json({
                    error: 'Refresh token inválido'
                });
            }
            
            // Generar nuevo token
            const tokenPayload = {
                id: usuario.id,
                email: usuario.email,
                rol: usuario.rol,
                nombre: usuario.nombre
            };
            
            const nuevoToken = generarToken(tokenPayload);
            const nuevoRefreshToken = generarRefreshToken({ id: usuario.id });
            
            res.status(200).json({
                token: nuevoToken,
                refreshToken: nuevoRefreshToken,
                expiresIn: process.env.JWT_EXPIRES_IN || '24h'
            });
            
        } catch (error) {
            console.error('Error en refresh token:', error);
            
            if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    error: 'Refresh token inválido o expirado'
                });
            }
            
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
    
    // PERFIL DEL USUARIO
    static async perfil(req, res) {
        try {
            const usuario = Usuario.buscarPorId(req.usuario.id);
            
            if (!usuario || !usuario.activo) {
                return res.status(404).json({
                    error: 'Usuario no encontrado'
                });
            }
            
            const usuarioRespuesta = Usuario.obtenerSinPassword(usuario);
            
            res.status(200).json({
                usuario: usuarioRespuesta
            });
            
        } catch (error) {
            console.error('Error al obtener perfil:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
    
    // LOGOUT (invalidar token - para implementación futura con blacklist)
    static async logout(req, res) {
        try {
            // Por ahora solo responder exitosamente
            // En una implementación completa se agregaría el token a una blacklist
            
            res.status(200).json({
                message: 'Logout exitoso'
            });
            
        } catch (error) {
            console.error('Error en logout:', error);
            res.status(500).json({
                error: 'Error interno del servidor'
            });
        }
    }
}

module.exports = AuthController;