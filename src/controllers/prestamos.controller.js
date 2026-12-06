const Prestamo = require('../models/prestamos.model');
const Libro = require('../models/libros.model');
const HttpError = require('../utils/httpError');

// GET: listar todos los prestamos
exports.listar = (req, res) => {
    res.json(Prestamo.todos());
};

// POST: registrar un prestamo
exports.crear = (req, res) => {
    const { libro_id, nombre_usuario } = req.body || {};

    // TODO 1 resuelto: validar los campos obligatorios
    if (
        !Number.isSafeInteger(libro_id) ||
        libro_id <= 0 ||
        typeof nombre_usuario !== 'string' ||
        !nombre_usuario.trim()
    ) {
        throw new HttpError(
            400,
            'libro_id y nombre_usuario son obligatorios y deben ser validos'
        );
    }

    // TODO 2 resuelto: comprobar que el libro existe
    const libro = Libro.porId(libro_id);

    if (!libro) {
        throw new HttpError(
            404,
            'Libro no encontrado'
        );
    }

    // TODO 3 resuelto: comprobar disponibilidad
    if (libro.disponible === 0) {
        throw new HttpError(
            409,
            'El libro no esta disponible'
        );
    }

    // TODO 4 resuelto: registrar el prestamo
    const prestamo = Prestamo.prestar(
        libro_id,
        nombre_usuario.trim()
    );

    res.status(201).json(prestamo);
};

// PUT: registrar la devolucion de un prestamo
exports.devolver = (req, res) => {

    // TODO 5 resuelto: comprobar que el prestamo existe
    const prestamo = Prestamo.porId(req.params.id);

    if (!prestamo) {
        throw new HttpError(
            404,
            'Prestamo no encontrado'
        );
    }

    // TODO 6 resuelto: evitar devoluciones duplicadas
    if (prestamo.fecha_devolucion !== null) {
        throw new HttpError(
            409,
            'El prestamo ya fue devuelto'
        );
    }

    // TODO 7 resuelto: registrar la devolucion
    const devolucion = Prestamo.devolver(
        prestamo.id,
        prestamo.libro_id
    );

    res.status(200).json(devolucion);
};