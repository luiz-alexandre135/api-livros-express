# Evidências dos testes

Testes executados em `http://localhost:3000`.

## Teste 1 — `GET /livros`

**Esperado:** JSON com os três livros iniciais e a quantidade (status 200)
**Obtido:** status 200 — ✅ aprovado

Resposta:

```json
{
  "quantidade": 3,
  "livros": [
    {
      "id": 1,
      "titulo": "Harry Potter e a Pedra Filosofal",
      "autor": "J. K. Rowling",
      "ano": 1997,
      "genero": "Fantasia"
    },
    {
      "id": 2,
      "titulo": "O Hobbit",
      "autor": "J. R. R. Tolkien",
      "ano": 1937,
      "genero": "Fantasia"
    },
    {
      "id": 3,
      "titulo": "Dom Casmurro",
      "autor": "Machado de Assis",
      "ano": 1899,
      "genero": "Romance"
    }
  ]
}
```

## Teste 2 — `POST /livros`

**Esperado:** Livro incluído e status 201 (status 201)
**Obtido:** status 201 — ✅ aprovado

Corpo enviado:

```json
{
  "titulo": "A Sociedade do Anel",
  "autor": "J. R. R. Tolkien",
  "ano": 1954,
  "genero": "Fantasia"
}
```

Resposta:

```json
{
  "id": 4,
  "titulo": "A Sociedade do Anel",
  "autor": "J. R. R. Tolkien",
  "ano": 1954,
  "genero": "Fantasia"
}
```

## Teste 3 — `GET /livros`

**Esperado:** Livro recém-cadastrado aparece (status 200)
**Obtido:** status 200 — ✅ aprovado

Resposta:

```json
{
  "quantidade": 4,
  "livros": [
    {
      "id": 1,
      "titulo": "Harry Potter e a Pedra Filosofal",
      "autor": "J. K. Rowling",
      "ano": 1997,
      "genero": "Fantasia"
    },
    {
      "id": 2,
      "titulo": "O Hobbit",
      "autor": "J. R. R. Tolkien",
      "ano": 1937,
      "genero": "Fantasia"
    },
    {
      "id": 3,
      "titulo": "Dom Casmurro",
      "autor": "Machado de Assis",
      "ano": 1899,
      "genero": "Romance"
    },
    {
      "id": 4,
      "titulo": "A Sociedade do Anel",
      "autor": "J. R. R. Tolkien",
      "ano": 1954,
      "genero": "Fantasia"
    }
  ]
}
```

## Teste 4 — `PUT /livros/2`

**Esperado:** Dados alterados e registro atualizado retornado (status 200)
**Obtido:** status 200 — ✅ aprovado

Corpo enviado:

```json
{
  "titulo": "O Hobbit — Edição revisada",
  "autor": "J. R. R. Tolkien",
  "ano": 1937,
  "genero": "Fantasia"
}
```

Resposta:

```json
{
  "id": 2,
  "titulo": "O Hobbit — Edição revisada",
  "autor": "J. R. R. Tolkien",
  "ano": 1937,
  "genero": "Fantasia"
}
```

## Teste 5 — `GET /livros`

**Esperado:** Dados atualizados aparecem (status 200)
**Obtido:** status 200 — ✅ aprovado

Resposta:

```json
{
  "quantidade": 4,
  "livros": [
    {
      "id": 1,
      "titulo": "Harry Potter e a Pedra Filosofal",
      "autor": "J. K. Rowling",
      "ano": 1997,
      "genero": "Fantasia"
    },
    {
      "id": 2,
      "titulo": "O Hobbit — Edição revisada",
      "autor": "J. R. R. Tolkien",
      "ano": 1937,
      "genero": "Fantasia"
    },
    {
      "id": 3,
      "titulo": "Dom Casmurro",
      "autor": "Machado de Assis",
      "ano": 1899,
      "genero": "Romance"
    },
    {
      "id": 4,
      "titulo": "A Sociedade do Anel",
      "autor": "J. R. R. Tolkien",
      "ano": 1954,
      "genero": "Fantasia"
    }
  ]
}
```

## Teste 6 — `DELETE /livros/3`

**Esperado:** Livro excluído e operação confirmada (status 200)
**Obtido:** status 200 — ✅ aprovado

Resposta:

```json
{
  "mensagem": "Livro com id 3 excluído com sucesso.",
  "livro": {
    "id": 3,
    "titulo": "Dom Casmurro",
    "autor": "Machado de Assis",
    "ano": 1899,
    "genero": "Romance"
  }
}
```

## Teste 7 — `GET /livros`

**Esperado:** Livro excluído não aparece mais (status 200)
**Obtido:** status 200 — ✅ aprovado

Resposta:

```json
{
  "quantidade": 3,
  "livros": [
    {
      "id": 1,
      "titulo": "Harry Potter e a Pedra Filosofal",
      "autor": "J. K. Rowling",
      "ano": 1997,
      "genero": "Fantasia"
    },
    {
      "id": 2,
      "titulo": "O Hobbit — Edição revisada",
      "autor": "J. R. R. Tolkien",
      "ano": 1937,
      "genero": "Fantasia"
    },
    {
      "id": 4,
      "titulo": "A Sociedade do Anel",
      "autor": "J. R. R. Tolkien",
      "ano": 1954,
      "genero": "Fantasia"
    }
  ]
}
```

## Teste 8 — `PUT /livros/9999`

**Esperado:** Status 404 para ID inexistente (status 404)
**Obtido:** status 404 — ✅ aprovado

Corpo enviado:

```json
{
  "titulo": "O Hobbit — Edição revisada",
  "autor": "J. R. R. Tolkien",
  "ano": 1937,
  "genero": "Fantasia"
}
```

Resposta:

```json
{
  "erro": "Livro com id 9999 não encontrado."
}
```

## Teste 9 — `DELETE /livros/9999`

**Esperado:** Status 404 para ID inexistente (status 404)
**Obtido:** status 404 — ✅ aprovado

Resposta:

```json
{
  "erro": "Livro com id 9999 não encontrado."
}
```

## Teste 10 — `POST /livros`

**Esperado:** Status 400 e mensagem compreensível (campo "autor" ausente) (status 400)
**Obtido:** status 400 — ✅ aprovado

Corpo enviado:

```json
{
  "titulo": "Livro sem autor",
  "ano": 2020,
  "genero": "Drama"
}
```

Resposta:

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O campo \"autor\" é obrigatório."
  ]
}
```

---

**Resultado: 10/10 testes aprovados.**