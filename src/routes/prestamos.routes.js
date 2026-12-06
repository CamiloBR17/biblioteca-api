const router = require('express').Router();

const c = require('../controllers/prestamos.controller');

// Consultar todos los prestamos
router.get('/', c.listar);

// Registrar un nuevo prestamo
router.post('/', c.crear);

// Registrar la devolucion de un prestamo
router.put('/:id/devolver', c.devolver);

module.exports = router;