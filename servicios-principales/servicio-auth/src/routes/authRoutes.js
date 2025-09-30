const express = require('express');
const { body, validationResult } = require('express-validator');
const AuthController = require('../controllers/authController');
const { verificarToken, verificarRol } = require('../middleware/authMiddleware');
const serviciosManager = require('../servicios');

const router = express.Router();

// Middleware para validar errores de express-validator
const validarCampos = (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({
            error: 'Error de validación',
            errores: errores.array()
        });
    }
    next();
};

// Validaciones para login
const validacionesLogin = [
    body('email')
        .isEmail()
        .withMessage('Debe ser un email válido')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 1 })
        .withMessage('La contraseña es requerida')
];

// Validaciones para registro
const validacionesRegistro = [
    body('email')
        .isEmail()
        .withMessage('Debe ser un email válido')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 6 })
        .withMessage('La contraseña debe tener al menos 6 caracteres')
        .matches(/^(?=.*[A-Za-z])(?=.*\d)/)
        .withMessage('La contraseña debe contener al menos una letra y un número'),
    body('nombre')
        .isLength({ min: 2, max: 50 })
        .withMessage('El nombre debe tener entre 2 y 50 caracteres')
        .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
        .withMessage('El nombre solo puede contener letras y espacios'),
    body('apellido')
        .isLength({ min: 2, max: 50 })
        .withMessage('El apellido debe tener entre 2 y 50 caracteres')
        .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
        .withMessage('El apellido solo puede contener letras y espacios'),
    body('rol')
        .optional()
        .isIn(['admin', 'empleado', 'usuario'])
        .withMessage('Rol inválido')
];

// Validaciones para refresh token
const validacionesRefreshToken = [
    body('refreshToken')
        .isLength({ min: 1 })
        .withMessage('Refresh token es requerido')
];

// RUTAS PÚBLICAS

// POST /api/auth/login - Iniciar sesión
router.post('/login', validacionesLogin, validarCampos, AuthController.login);

// POST /api/auth/registro - Registrar nuevo usuario
router.post('/registro', validacionesRegistro, validarCampos, AuthController.registro);

// POST /api/auth/refresh - Renovar token
router.post('/refresh', validacionesRefreshToken, validarCampos, AuthController.refreshToken);

// RUTAS PROTEGIDAS (requieren token)

// GET /api/auth/verificar - Verificar si el token es válido
router.get('/verificar', verificarToken, AuthController.verificarToken);

// GET /api/auth/perfil - Obtener perfil del usuario
router.get('/perfil', verificarToken, AuthController.perfil);

// POST /api/auth/logout - Cerrar sesión
router.post('/logout', verificarToken, AuthController.logout);

// RUTAS DE ADMINISTRACIÓN (solo admin)

// GET /api/auth/usuarios - Listar todos los usuarios (solo admin)
router.get('/usuarios', verificarToken, verificarRol('admin'), async (req, res) => {
    try {
        const Usuario = require('../models/Usuario');
        const usuarios = Usuario.listar();
        
        res.status(200).json({
            usuarios
        });
    } catch (error) {
        console.error('Error al listar usuarios:', error);
        res.status(500).json({
            error: 'Error interno del servidor'
        });
    }
});

// PUT /api/auth/usuario/:id/estado - Activar/desactivar usuario (solo admin)
router.put('/usuario/:id/estado', verificarToken, verificarRol('admin'), async (req, res) => {
    try {
        const { id } = req.params;
        const { activo } = req.body;
        
        if (typeof activo !== 'boolean') {
            return res.status(400).json({
                error: 'El campo activo debe ser true o false'
            });
        }
        
        const Usuario = require('../models/Usuario');
        const usuario = Usuario.actualizar(id, { activo });
        
        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado'
            });
        }
        
        const usuarioRespuesta = Usuario.obtenerSinPassword(usuario);
        
        res.status(200).json({
            message: `Usuario ${activo ? 'activado' : 'desactivado'} exitosamente`,
            usuario: usuarioRespuesta
        });
    } catch (error) {
        console.error('Error al cambiar estado del usuario:', error);
        res.status(500).json({
            error: 'Error interno del servidor'
        });
    }
});

// ========================================
// RUTAS PARA GESTIÓN DE SERVICIOS
// ========================================

// Crear nuevo servicio (solo administradores)
router.post('/servicios', verificarToken, verificarRol(['admin']), [
    body('categoria').notEmpty().withMessage('La categoría es requerida'),
    body('servicio').notEmpty().withMessage('El nombre del servicio es requerido'),
    body('tiempoDuracion').isNumeric().withMessage('El tiempo de duración debe ser numérico'),
    body('descripcion').notEmpty().withMessage('La descripción es requerida'),
    body('costo').isNumeric().withMessage('El costo debe ser numérico')
], validarCampos, async (req, res) => {
    try {
        const nuevoServicio = serviciosManager.crearNuevoServicio(req.body);
        
        res.status(201).json({
            success: true,
            message: 'Servicio creado exitosamente',
            servicio: nuevoServicio
        });
    } catch (error) {
        console.error('Error al crear servicio:', error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// Obtener todos los servicios
router.get('/servicios', verificarToken, async (req, res) => {
    try {
        const servicios = serviciosManager.obtenerTodosLosServicios();
        
        res.json({
            success: true,
            servicios: servicios
        });
    } catch (error) {
        console.error('Error al obtener servicios:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor'
        });
    }
});

module.exports = router;