// ========================================
// GESTIÓN DE SERVICIOS - TURNERO NEWWABE
// ========================================
// Archivo para almacenar y gestionar todos los servicios del sistema

let servicios = [
  // Servicios de ejemplo
  {
    id: 1,
    categoria: 'consulta',
    servicio: 'Consulta General',
    tiempoDuracion: 30,
    descripcion: 'Consulta médica general con revisión básica',
    costo: 15000,
    fechaCreacion: new Date().toISOString(),
    activo: true
  },
  {
    id: 2,
    categoria: 'tratamiento',
    servicio: 'Limpieza Dental',
    tiempoDuracion: 45,
    descripcion: 'Limpieza profunda y revisión dental completa',
    costo: 25000,
    fechaCreacion: new Date().toISOString(),
    activo: true
  }
];

let siguienteId = 3;

// ========================================
// FUNCIONES PARA GESTIONAR SERVICIOS
// ========================================

/**
 * Obtener todos los servicios
 */
const obtenerTodosLosServicios = () => {
  return servicios.filter(servicio => servicio.activo);
};

/**
 * Obtener servicio por ID
 */
const obtenerServicioPorId = (id) => {
  return servicios.find(servicio => servicio.id === parseInt(id) && servicio.activo);
};

/**
 * Obtener servicios por categoría
 */
const obtenerServiciosPorCategoria = (categoria) => {
  return servicios.filter(servicio => 
    servicio.categoria === categoria && servicio.activo
  );
};

/**
 * Crear nuevo servicio
 */
const crearNuevoServicio = (datosServicio) => {
  // Validar datos requeridos
  const { categoria, servicio, tiempoDuracion, descripcion, costo } = datosServicio;
  
  if (!categoria || !servicio || !tiempoDuracion || !descripcion || costo === undefined) {
    throw new Error('Todos los campos son requeridos');
  }

  // Validar que no exista un servicio con el mismo nombre
  const servicioExistente = servicios.find(s => 
    s.servicio.toLowerCase() === servicio.toLowerCase() && s.activo
  );
  
  if (servicioExistente) {
    throw new Error('Ya existe un servicio con ese nombre');
  }

  // Crear el nuevo servicio
  const nuevoServicio = {
    id: siguienteId++,
    categoria: categoria.toLowerCase(),
    servicio: servicio.trim(),
    tiempoDuracion: parseInt(tiempoDuracion),
    descripcion: descripcion.trim(),
    costo: parseFloat(costo),
    fechaCreacion: new Date().toISOString(),
    activo: true
  };

  servicios.push(nuevoServicio);
  return nuevoServicio;
};

/**
 * Actualizar servicio existente
 */
const actualizarServicio = (id, datosActualizados) => {
  const indice = servicios.findIndex(servicio => servicio.id === parseInt(id));
  
  if (indice === -1) {
    throw new Error('Servicio no encontrado');
  }

  // Actualizar solo los campos proporcionados
  servicios[indice] = {
    ...servicios[indice],
    ...datosActualizados,
    id: parseInt(id), // Mantener el ID original
    fechaActualizacion: new Date().toISOString()
  };

  return servicios[indice];
};

/**
 * Eliminar servicio (soft delete)
 */
const eliminarServicio = (id) => {
  const indice = servicios.findIndex(servicio => servicio.id === parseInt(id));
  
  if (indice === -1) {
    throw new Error('Servicio no encontrado');
  }

  servicios[indice].activo = false;
  servicios[indice].fechaEliminacion = new Date().toISOString();
  
  return servicios[indice];
};

/**
 * Buscar servicios por texto
 */
const buscarServicios = (texto) => {
  const textoBusqueda = texto.toLowerCase();
  
  return servicios.filter(servicio => 
    servicio.activo && (
      servicio.servicio.toLowerCase().includes(textoBusqueda) ||
      servicio.descripcion.toLowerCase().includes(textoBusqueda) ||
      servicio.categoria.toLowerCase().includes(textoBusqueda)
    )
  );
};

/**
 * Obtener estadísticas de servicios
 */
const obtenerEstadisticasServicios = () => {
  const serviciosActivos = servicios.filter(s => s.activo);
  
  return {
    totalServicios: serviciosActivos.length,
    serviciosPorCategoria: serviciosActivos.reduce((acc, servicio) => {
      acc[servicio.categoria] = (acc[servicio.categoria] || 0) + 1;
      return acc;
    }, {}),
    costoPromedio: serviciosActivos.reduce((sum, s) => sum + s.costo, 0) / serviciosActivos.length,
    tiempoPromedio: serviciosActivos.reduce((sum, s) => sum + s.tiempoDuracion, 0) / serviciosActivos.length
  };
};

module.exports = {
  obtenerTodosLosServicios,
  obtenerServicioPorId,
  obtenerServiciosPorCategoria,
  crearNuevoServicio,
  actualizarServicio,
  eliminarServicio,
  buscarServicios,
  obtenerEstadisticasServicios
};