// Modelo temporal de usuarios en memoria
// En producción esto debería estar en una base de datos

const { hashearPassword } = require('../utils/validaciones');

// Base de datos temporal en memoria
let usuarios = [
    {
        id: 1,
        email: 'admin@test.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj2yPjy7GCii', // 123456
        nombre: 'Administrador',
        apellido: 'Sistema',
        rol: 'admin',
        activo: true,
        fechaCreacion: new Date('2024-01-01T00:00:00Z'),
        ultimoLogin: null
    },
    {
        id: 2,
        email: 'empleado@test.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj2yPjy7GCii', // 123456
        nombre: 'Juan',
        apellido: 'Empleado',
        rol: 'empleado',
        activo: true,
        fechaCreacion: new Date('2024-01-01T00:00:00Z'),
        ultimoLogin: null
    },
    {
        id: 3,
        email: 'usuario@test.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj2yPjy7GCii', // 123456
        nombre: 'María',
        apellido: 'Usuario',
        rol: 'usuario',
        activo: true,
        fechaCreacion: new Date('2024-01-01T00:00:00Z'),
        ultimoLogin: null
    }
];

let siguienteId = 4;

class Usuario {
    // Buscar usuario por email
    static buscarPorEmail(email) {
        return usuarios.find(usuario => usuario.email.toLowerCase() === email.toLowerCase());
    }
    
    // Buscar usuario por ID
    static buscarPorId(id) {
        return usuarios.find(usuario => usuario.id === parseInt(id));
    }
    
    // Crear nuevo usuario
    static async crear(datosUsuario) {
        const nuevoUsuario = {
            id: siguienteId++,
            email: datosUsuario.email.toLowerCase(),
            password: datosUsuario.password, // Ya debería venir hasheada
            nombre: datosUsuario.nombre,
            apellido: datosUsuario.apellido,
            rol: datosUsuario.rol || 'usuario',
            activo: true,
            fechaCreacion: new Date(),
            ultimoLogin: null
        };
        
        usuarios.push(nuevoUsuario);
        return nuevoUsuario;
    }
    
    // Actualizar usuario
    static actualizar(id, datosActualizados) {
        const indice = usuarios.findIndex(usuario => usuario.id === parseInt(id));
        
        if (indice === -1) {
            return null;
        }
        
        usuarios[indice] = {
            ...usuarios[indice],
            ...datosActualizados,
            id: parseInt(id) // Asegurar que el ID no cambie
        };
        
        return usuarios[indice];
    }
    
    // Actualizar último login
    static actualizarUltimoLogin(id) {
        const usuario = this.buscarPorId(id);
        if (usuario) {
            usuario.ultimoLogin = new Date();
            return usuario;
        }
        return null;
    }
    
    // Listar usuarios (sin contraseñas)
    static listar(filtros = {}) {
        let usuariosFiltrados = usuarios;
        
        if (filtros.rol) {
            usuariosFiltrados = usuariosFiltrados.filter(u => u.rol === filtros.rol);
        }
        
        if (filtros.activo !== undefined) {
            usuariosFiltrados = usuariosFiltrados.filter(u => u.activo === filtros.activo);
        }
        
        // Remover contraseñas de la respuesta
        return usuariosFiltrados.map(usuario => {
            const { password, ...usuarioSinPassword } = usuario;
            return usuarioSinPassword;
        });
    }
    
    // Eliminar usuario (soft delete)
    static eliminar(id) {
        const usuario = this.buscarPorId(id);
        if (usuario) {
            usuario.activo = false;
            return true;
        }
        return false;
    }
    
    // Verificar si email existe
    static emailExiste(email) {
        return this.buscarPorEmail(email) !== undefined;
    }
    
    // Obtener usuario sin contraseña
    static obtenerSinPassword(usuario) {
        if (!usuario) return null;
        const { password, ...usuarioSinPassword } = usuario;
        return usuarioSinPassword;
    }
}

module.exports = Usuario;