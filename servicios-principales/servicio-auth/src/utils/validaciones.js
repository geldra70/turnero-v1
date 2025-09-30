const bcrypt = require('bcryptjs');

// Hashear contraseña
const hashearPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(12);
        return await bcrypt.hash(password, salt);
    } catch (error) {
        throw new Error('Error al hashear contraseña');
    }
};

// Comparar contraseña
const compararPassword = async (password, hashedPassword) => {
    try {
        return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
        throw new Error('Error al comparar contraseña');
    }
};

// Validar email
const validarEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Validar contraseña
const validarPassword = (password) => {
    // Mínimo 6 caracteres, al menos una letra y un número
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/;
    return passwordRegex.test(password);
};

// Validar nombre
const validarNombre = (nombre) => {
    return nombre && nombre.trim().length >= 2 && nombre.trim().length <= 50;
};

// Validar rol
const validarRol = (rol) => {
    const rolesValidos = ['admin', 'empleado', 'usuario'];
    return rolesValidos.includes(rol);
};

// Sanitizar entrada
const sanitizarTexto = (texto) => {
    if (typeof texto !== 'string') return '';
    return texto.trim().replace(/[<>]/g, '');
};

module.exports = {
    hashearPassword,
    compararPassword,
    validarEmail,
    validarPassword,
    validarNombre,
    validarRol,
    sanitizarTexto
};