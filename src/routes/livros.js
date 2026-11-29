const express = require('express');
const Livro = require('../models/livroModel');
const { validarLivro, validarId } = require('../validators/livroValidator');

const router = express.Router();

router.get('/', (req, res, next) => {
    try {
        const livros = Livro.listarTodos();
        res.status(200).json({ quantidade: livros.length, livros });
    } catch (erro) {
        next(erro);
    }
});

router.post('/', (req, res, next) => {
    try {
        const { erros, dados } = validarLivro(req.body);
        if (erros.length > 0) {
            return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
        }
        const livro = Livro.criar(dados);
        res.status(201).json(livro);
    } catch (erro) {
        next(erro);
    }
});

router.put('/:id', (req, res, next) => {
    try {
        const id = validarId(req.params.id);
        if (id === null) {
            return res.status(400).json({ erro: 'O id informado deve ser um número inteiro positivo.' });
        }

        if (!Livro.buscarPorId(id)) {
            return res.status(404).json({ erro: `Livro com id ${id} não encontrado.` });
        }

        const { erros, dados } = validarLivro(req.body);
        if (erros.length > 0) {
            return res.status(400).json({ erro: 'Dados inválidos.', detalhes: erros });
        }

        const livroAtualizado = Livro.atualizar(id, dados);
        res.status(200).json(livroAtualizado);
    } catch (erro) {
        next(erro);
    }
});

router.delete('/:id', (req, res, next) => {
    try {
        const id = validarId(req.params.id);
        if (id === null) {
            return res.status(400).json({ erro: 'O id informado deve ser um número inteiro positivo.' });
        }

        const livro = Livro.buscarPorId(id);
        if (!livro) {
            return res.status(404).json({ erro: `Livro com id ${id} não encontrado.` });
        }

        Livro.excluir(id);
        res.status(200).json({ mensagem: `Livro com id ${id} excluído com sucesso.`, livro });
    } catch (erro) {
        next(erro);
    }
});

module.exports = router;