const db = require('../config/db');

// Buscar un libro por su identificador
const porId = (id) => {
    return db.prepare(
        'SELECT * FROM libros WHERE id = ?'
    ).get(id);
};

// Consultar todos los libros o filtrar por autor
const todos = (autor) => {
    return autor
        ? db.prepare(
            'SELECT * FROM libros WHERE autor LIKE ?'
        ).all(`%${autor}%`)
        : db.prepare(
            'SELECT * FROM libros'
        ).all();
};

// Registrar un libro
const crear = ({ titulo, autor, anio, isbn }) => {
    const r = db.prepare(`
        INSERT INTO libros (titulo, autor, anio, isbn)
        VALUES (?, ?, ?, ?)
    `).run(
        titulo,
        autor,
        anio ?? null,
        isbn ?? null
    );

    return porId(r.lastInsertRowid);
};

// Actualizar un libro
const actualizar = (id, { titulo, autor, anio, isbn }) => {
    db.prepare(`
        UPDATE libros
        SET titulo = ?, autor = ?, anio = ?, isbn = ?
        WHERE id = ?
    `).run(
        titulo,
        autor,
        anio ?? null,
        isbn ?? null,
        id
    );

    return porId(id);
};

// Eliminar un libro
const eliminar = (id) => {
    return db.prepare(
        'DELETE FROM libros WHERE id = ?'
    ).run(id).changes;
};

module.exports = {
    porId,
    todos,
    crear,
    actualizar,
    eliminar
};