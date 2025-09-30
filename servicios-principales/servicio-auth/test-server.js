// Archivo de prueba simple para verificar Express
const express = require('express');

const app = express();
const PORT = 3002;

app.get('/test', (req, res) => {
    res.json({ message: 'Test successful', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🧪 Servidor de prueba en puerto ${PORT}`);
    console.log(`📋 Test endpoint: http://localhost:${PORT}/test`);
});

// Manejar errores
process.on('uncaughtException', (error) => {
    console.error('Error no capturado:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Promesa rechazada no manejada:', reason);
    process.exit(1);
});