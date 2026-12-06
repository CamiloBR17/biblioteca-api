const express = require('express');
require('./config/db');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const librosRoutes = require('./routes/libros.routes');

const app = express();

// Middlewares globales
app.use(logger);
app.use(express.json());

// Ruta de prueba del servidor
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API REST de Biblioteca Digital',
        estado: 'Servidor funcionando correctamente'
    });
});

// Rutas de libros
app.use('/api/libros', librosRoutes);

// Las rutas de prestamos se agregaran posteriormente.

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});

// Middleware global de errores
app.use(errorHandler);

module.exports = app;