const CAMPOS_TEXTO = ['titulo', 'autor', 'genero'];

function validarLivro(corpo) {
    const erros = [];

    if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) {
        return { erros: ['O corpo da requisição deve ser um objeto JSON com os dados do livro.'], dados: null };
    }

    for (const campo of CAMPOS_TEXTO) {
        const valor = corpo[campo];
        if (valor === undefined || valor === null) {
            erros.push(`O campo "${campo}" é obrigatório.`);
        } else if (typeof valor !== 'string' || valor.trim() === '') {
            erros.push(`O campo "${campo}" deve ser um texto não vazio.`);
        }
    }

    const anoAtual = new Date().getFullYear();
    if (corpo.ano === undefined || corpo.ano === null) {
        erros.push('O campo "ano" é obrigatório.');
    } else if (!Number.isInteger(corpo.ano)) {
        erros.push('O campo "ano" deve ser um número inteiro (ex.: 1954).');
    } else if (corpo.ano < 1 || corpo.ano > anoAtual) {
        erros.push(`O campo "ano" deve estar entre 1 e ${anoAtual}.`);
    }

    if (erros.length > 0) return { erros, dados: null };

    return {
        erros: [],
        dados: {
            titulo: corpo.titulo.trim(),
            autor: corpo.autor.trim(),
            ano: corpo.ano,
            genero: corpo.genero.trim()
        }
    };
}

function validarId(idTexto) {
    if (!/^\d+$/.test(String(idTexto))) return null;
    const id = Number(idTexto);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

module.exports = { validarLivro, validarId };