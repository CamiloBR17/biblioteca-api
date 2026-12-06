const router = require('express').Router();

const c = require('../controllers/libros.controller');

// Consultar todos los libros
router.get('/', c.listar);

// Consultar un libro por ID
router.get('/:id', c.obtener);

// Crear un libro
router.post('/', c.crear);

// Actualizar un libro
router.put('/:id', c.actualizar);

// Eliminar un libro
router.delete('/:id', c.eliminar);

module.exports = router;