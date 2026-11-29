const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const pastaDados = path.join(__dirname, '..', '..', 'data');
const caminhoBanco = path.join(pastaDados, 'livros.db');

fs.mkdirSync(pastaDados, { recursive: true });

const db = new Database(caminhoBanco);

db.exec(`
    CREATE TABLE IF NOT EXISTS livros (
        id     INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT    NOT NULL,
        autor  TEXT    NOT NULL,
        ano    INTEGER NOT NULL,
        genero TEXT    NOT NULL
    )
`);

const livrosIniciais = [
    { titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J. K. Rowling', ano: 1997, genero: 'Fantasia' },
    { titulo: 'O Hobbit', autor: 'J. R. R. Tolkien', ano: 1937, genero: 'Fantasia' },
    { titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899, genero: 'Romance' }
];

function inserirDadosIniciais() {
    const { total } = db.prepare('SELECT COUNT(*) AS total FROM livros').get();
    if (total > 0) return;

    const inserir = db.prepare(
        'INSERT INTO livros (titulo, autor, ano, genero) VALUES (@titulo, @autor, @ano, @genero)'
    );
    const inserirTodos = db.transaction((livros) => {
        for (const livro of livros) inserir.run(livro);
    });
    inserirTodos(livrosIniciais);
    console.log('Banco inicializado com os 3 livros iniciais.');
}

inserirDadosIniciais();

module.exports = db;