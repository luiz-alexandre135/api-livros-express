const db = require('../database/database');

function listarTodos() {
    return db.prepare('SELECT id, titulo, autor, ano, genero FROM livros ORDER BY id').all();
}

function buscarPorId(id) {
    return db.prepare('SELECT id, titulo, autor, ano, genero FROM livros WHERE id = ?').get(id);
}

function criar({ titulo, autor, ano, genero }) {
    const resultado = db
        .prepare('INSERT INTO livros (titulo, autor, ano, genero) VALUES (?, ?, ?, ?)')
        .run(titulo, autor, ano, genero);
    return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, { titulo, autor, ano, genero }) {
    const resultado = db
        .prepare('UPDATE livros SET titulo = ?, autor = ?, ano = ?, genero = ? WHERE id = ?')
        .run(titulo, autor, ano, genero, id);
    if (resultado.changes === 0) return null;
    return buscarPorId(id);
}

function excluir(id) {
    const resultado = db.prepare('DELETE FROM livros WHERE id = ?').run(id);
    return resultado.changes > 0;
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, excluir };
