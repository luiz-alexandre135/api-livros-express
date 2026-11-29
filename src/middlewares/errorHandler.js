function rotaNaoEncontrada(req, res) {
    res.status(404).json({ erro: `Rota ${req.method} ${req.originalUrl || req.url} não encontrada.` });
}

function tratadorDeErros(erro, req, res, next) {
    if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'O corpo da requisição contém um JSON inválido.' });
    }

    console.error('[ERRO]', erro);
    res.status(500).json({ erro: 'Erro interno do servidor. Tente novamente mais tarde.' });
}

module.exports = { rotaNaoEncontrada, tratadorDeErros };