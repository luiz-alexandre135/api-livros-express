const fs = require('fs');
const path = require('path');

const BASE = process.env.API_URL || 'http://localhost:3000';

const novoLivro = { titulo: 'A Sociedade do Anel', autor: 'J. R. R. Tolkien', ano: 1954, genero: 'Fantasia' };
const livroAtualizado = { titulo: 'O Hobbit — Edição revisada', autor: 'J. R. R. Tolkien', ano: 1937, genero: 'Fantasia' };

const testes = [
    { n: 1, metodo: 'GET', url: '/livros', esperado: 200, descricao: 'JSON com os três livros iniciais e a quantidade' },
    { n: 2, metodo: 'POST', url: '/livros', corpo: novoLivro, esperado: 201, descricao: 'Livro incluído e status 201' },
    { n: 3, metodo: 'GET', url: '/livros', esperado: 200, descricao: 'Livro recém-cadastrado aparece' },
    { n: 4, metodo: 'PUT', url: '/livros/2', corpo: livroAtualizado, esperado: 200, descricao: 'Dados alterados e registro atualizado retornado' },
    { n: 5, metodo: 'GET', url: '/livros', esperado: 200, descricao: 'Dados atualizados aparecem' },
    { n: 6, metodo: 'DELETE', url: '/livros/3', esperado: 200, descricao: 'Livro excluído e operação confirmada' },
    { n: 7, metodo: 'GET', url: '/livros', esperado: 200, descricao: 'Livro excluído não aparece mais' },
    { n: 8, metodo: 'PUT', url: '/livros/9999', corpo: livroAtualizado, esperado: 404, descricao: 'Status 404 para ID inexistente' },
    { n: 9, metodo: 'DELETE', url: '/livros/9999', esperado: 404, descricao: 'Status 404 para ID inexistente' },
    { n: 10, metodo: 'POST', url: '/livros', corpo: { titulo: 'Livro sem autor', ano: 2020, genero: 'Drama' }, esperado: 400, descricao: 'Status 400 e mensagem compreensível (campo "autor" ausente)' }
];

async function executar() {
    let md = '# Evidências dos testes\n\n';
    md += `Testes executados em ${new Date().toLocaleString('pt-BR')} contra \`${BASE}\`.\n\n`;
    let aprovados = 0;

    for (const t of testes) {
        const opcoes = { method: t.metodo, headers: {} };
        if (t.corpo) {
            opcoes.headers['Content-Type'] = 'application/json';
            opcoes.body = JSON.stringify(t.corpo);
        }
        const resp = await fetch(BASE + t.url, opcoes);
        const texto = await resp.text();
        let corpoResp;
        try {
            corpoResp = JSON.stringify(JSON.parse(texto), null, 2);
        } catch {
            corpoResp = texto || '(sem conteúdo)';
        }

        const ok = resp.status === t.esperado;
        if (ok) aprovados++;
        console.log(`${ok ? '✔' : '✘'} Teste ${t.n}: ${t.metodo} ${t.url} → ${resp.status} (esperado ${t.esperado})`);

        md += `## Teste ${t.n} — \`${t.metodo} ${t.url}\`\n\n`;
        md += `**Esperado:** ${t.descricao} (status ${t.esperado})  \n`;
        md += `**Obtido:** status ${resp.status} — ${ok ? '✅ aprovado' : '❌ reprovado'}\n\n`;
        if (t.corpo) md += 'Corpo enviado:\n\n```json\n' + JSON.stringify(t.corpo, null, 2) + '\n```\n\n';
        md += 'Resposta:\n\n```json\n' + corpoResp + '\n```\n\n';
    }

    md += `---\n\n**Resultado: ${aprovados}/${testes.length} testes aprovados.**\n`;
    const destino = path.join(__dirname, '..', 'docs', 'evidencias-testes.md');
    fs.writeFileSync(destino, md);
    console.log(`\n${aprovados}/${testes.length} aprovados. Evidências salvas em docs/evidencias-testes.md`);
}

executar().catch((erro) => {
    console.error('Não foi possível executar os testes. O servidor está rodando em ' + BASE + '?');
    console.error(erro.message);
    process.exit(1);
});
