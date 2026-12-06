const db = require('../config/db');

// Buscar un prestamo por ID
const porId = (id) => {
    return db.prepare(
        'SELECT * FROM prestamos WHERE id = ?'
    ).get(id);
};

// Consultar todos los prestamos
const todos = () => {
    return db.prepare(`
        SELECT p.*, l.titulo
        FROM prestamos p
        JOIN libros l ON l.id = p.libro_id
        ORDER BY p.id DESC
    `).all();
};

// Registrar un prestamo mediante una transaccion
const prestar = db.transaction((libroId, nombreUsuario) => {
    const r = db.prepare(`
        INSERT INTO prestamos (libro_id, nombre_usuario)
        VALUES (?, ?)
    `).run(libroId, nombreUsuario);

    db.prepare(`
        UPDATE libros
        SET disponible = 0
        WHERE id = ?
    `).run(libroId);

    return porId(r.lastInsertRowid);
});

// Registrar una devolucion mediante una transaccion
const devolver = db.transaction((id, libroId) => {
    db.prepare(`
        UPDATE prestamos
        SET fecha_devolucion = CURRENT_TIMESTAMP
        WHERE id = ?
    `).run(id);

    db.prepare(`
        UPDATE libros
        SET disponible = 1
        WHERE id = ?
    `).run(libroId);

    return porId(id);
});

module.exports = {
    porId,
    todos,
    prestar,
    devolver
};