const express = require('express');
require('./database/database');
const livrosRoutes = require('./routes/livros');
const { rotaNaoEncontrada, tratadorDeErros } = require('./middlewares/errorHandler');

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Catálogo de Livros. Acesse GET /livros.' });
});

app.use('/livros', livrosRoutes);

app.use(rotaNaoEncontrada);
app.use(tratadorDeErros);

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});

module.exports = app;
