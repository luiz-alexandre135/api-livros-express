# API de Catálogo de Livros — Node.js + Express + SQLite

API REST para consultar, cadastrar, atualizar e excluir livros, com dados guardados em um banco **SQLite**.

## Objetivo

Praticar a criação de uma API REST com Express: organização de rotas, métodos HTTP (GET, POST, PUT e DELETE), parâmetros de URL, corpo JSON, códigos de status HTTP, integração com banco de dados e tratamento de erros.

## Tecnologias

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Express.js](https://expressjs.com/): framework web
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3): acesso ao banco SQLite
- [nodemon](https://nodemon.io/): reinicia o servidor automaticamente durante o desenvolvimento

## Pré-requisitos

- Node.js 18+ e npm instalados (`node -v` e `npm -v` para conferir)
- Git
- Uma ferramenta de testes HTTP (Thunder Client, Postman ou Insomnia), opcional

## Instalação

```bash
git clone https://github.com/SEU-USUARIO/api-livros-express.git
cd api-livros-express
npm install
```

## Execução

```bash
npm start      # modo normal
npm run dev    # modo desenvolvimento (nodemon)
```

A API fica disponível em **http://localhost:3000**.

Na primeira execução a aplicação cria sozinha o arquivo `data/livros.db`, a tabela `livros` e os 3 livros iniciais. Nada precisa ser configurado à mão. Os livros iniciais só são inseridos quando a tabela está vazia, então reiniciar o servidor **não duplica** os registros.

> Para voltar ao estado inicial, pare o servidor, apague a pasta `data/` e inicie de novo.

## Estrutura do projeto

```
api-livros-express/
├── src/
│   ├── app.js                     # Configura o Express e inicia o servidor
│   ├── database/database.js       # Conexão SQLite, criação da tabela e dados iniciais
│   ├── models/livroModel.js       # Consultas SQL (listar, buscar, criar, atualizar, excluir)
│   ├── validators/livroValidator.js # Validação do corpo JSON e do id
│   ├── routes/livros.js           # Rotas /livros
│   └── middlewares/errorHandler.js # 404 de rota e tratamento central de erros
├── scripts/testar-api.js          # Executa os 10 testes obrigatórios
├── docs/evidencias-testes.md      # Evidências dos testes
├── .gitignore
├── package.json
└── README.md
```

## Modelo de dados

| Campo  | Tipo    | Obrigatório |
|--------|---------|-------------|
| id     | INTEGER (chave primária, autoincremento) | Gerado pelo banco |
| titulo | TEXT    | Sim |
| autor  | TEXT    | Sim |
| ano    | INTEGER | Sim |
| genero | TEXT    | Sim |

## Rotas

| Método | Endpoint      | Descrição | Status |
|--------|---------------|-----------|--------|
| GET    | `/livros`     | Lista todos os livros com a quantidade | 200 |
| POST   | `/livros`     | Cadastra um livro | 201, 400 |
| PUT    | `/livros/:id` | Atualiza um livro pelo id | 200, 400, 404 |
| DELETE | `/livros/:id` | Exclui um livro pelo id | 200, 400, 404 |

Regras de validação (POST e PUT):

- `titulo`, `autor` e `genero` são obrigatórios e devem ser textos não vazios.
- `ano` é obrigatório e deve ser um número inteiro entre 1 e o ano atual.
- O `id` da URL deve ser um inteiro positivo (senão a resposta é **400**).
- JSON mal formatado retorna **400**. Erros internos retornam **500** com uma mensagem genérica, sem expor detalhes técnicos.

### GET /livros

**Resposta 200**

```json
{
  "quantidade": 3,
  "livros": [
    { "id": 1, "titulo": "Harry Potter e a Pedra Filosofal", "autor": "J. K. Rowling", "ano": 1997, "genero": "Fantasia" },
    { "id": 2, "titulo": "O Hobbit", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" },
    { "id": 3, "titulo": "Dom Casmurro", "autor": "Machado de Assis", "ano": 1899, "genero": "Romance" }
  ]
}
```

### POST /livros

**Requisição**

```json
{ "titulo": "A Sociedade do Anel", "autor": "J. R. R. Tolkien", "ano": 1954, "genero": "Fantasia" }
```

**Resposta 201**

```json
{ "id": 4, "titulo": "A Sociedade do Anel", "autor": "J. R. R. Tolkien", "ano": 1954, "genero": "Fantasia" }
```

**Resposta 400** (campo ausente)

```json
{ "erro": "Dados inválidos.", "detalhes": ["O campo \"autor\" é obrigatório."] }
```

### PUT /livros/:id

**Requisição** `PUT /livros/2`

```json
{ "titulo": "O Hobbit — Edição revisada", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" }
```

**Resposta 200**

```json
{ "id": 2, "titulo": "O Hobbit — Edição revisada", "autor": "J. R. R. Tolkien", "ano": 1937, "genero": "Fantasia" }
```

**Resposta 404** `PUT /livros/9999`

```json
{ "erro": "Livro com id 9999 não encontrado." }
```

### DELETE /livros/:id

**Resposta 200** `DELETE /livros/3`

```json
{
  "mensagem": "Livro com id 3 excluído com sucesso.",
  "livro": { "id": 3, "titulo": "Dom Casmurro", "autor": "Machado de Assis", "ano": 1899, "genero": "Romance" }
}
```

**Resposta 404** `DELETE /livros/9999`

```json
{ "erro": "Livro com id 9999 não encontrado." }
```

## Testes

Os 10 testes obrigatórios da atividade estão documentados em [`docs/evidencias-testes.md`](docs/evidencias-testes.md).

Para executá-los automaticamente, com o banco recém-criado:

```bash
# terminal 1
npm start

# terminal 2
npm run testar
```

O script mostra o resultado de cada teste e regrava `docs/evidencias-testes.md` com as requisições e respostas reais.

| # | Requisição | Resultado esperado |
|---|------------|--------------------|
| 1 | GET /livros | JSON com os três livros iniciais e a quantidade |
| 2 | POST /livros | Livro incluído e status 201 |
| 3 | GET /livros | Livro recém-cadastrado aparece |
| 4 | PUT /livros/2 | Registro atualizado retornado |
| 5 | GET /livros | Dados atualizados aparecem |
| 6 | DELETE /livros/3 | Livro excluído e operação confirmada |
| 7 | GET /livros | Livro excluído não aparece mais |
| 8 | PUT /livros/9999 | Status 404 |
| 9 | DELETE /livros/9999 | Status 404 |
| 10 | POST /livros sem campo obrigatório | Status 400 e mensagem compreensível |

As capturas de tela dos testes no Thunder Client/Postman ficam em `docs/prints/`.
