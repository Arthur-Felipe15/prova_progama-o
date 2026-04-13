# API de Filmes

API REST desenvolvida em NestJS para cadastro de filmes, com busca por `id`, filtro por `nome`, atualização e exclusão lógica ou física.

## Tecnologias

- NestJS
- TypeORM
- MySQL para persistência principal
- SQLite em memória apenas para os testes automatizados

## Endpoints

### `POST /filmes`

Cria um novo filme.

Exemplo de payload:

```json
{
  "estilo": 1,
  "nome": "Matrix",
  "ano": "1999",
  "duracao": "136",
  "foto": "matrix.jpg",
  "sinopse": "Neo descobre a verdade sobre a Matrix.",
  "video": "matrix-trailer.mp4"
}
```

### `GET /filmes/:id`

Busca um filme ativo pelo identificador.

### `GET /filmes?nome=matrix`

Lista filmes ativos. Quando `nome` é informado, faz filtro parcial.

### `PATCH /filmes/:id`

Atualiza um filme existente.

### `DELETE /filmes/:id?modo=logico|fisico`

- Sem parâmetro, remove logicamente.
- Com `modo=fisico`, remove o registro da tabela.

## Como configurar o MySQL

```bash
cp .env.example .env
```

Preencha o arquivo `.env` com os dados do seu banco MySQL já existente.

Variáveis usadas:

- `DB_TYPE=mysql`
- `DB_HOST`
- `DB_PORT`
- `DB_USERNAME`
- `DB_PASSWORD`
- `DB_DATABASE`

Importante: a aplicação está com `synchronize: false`, então ela não cria nem altera tabelas no banco.

## Como rodar

```bash
npm install
npm run start:dev
```

A API sobe por padrão em `http://localhost:3000`.

## Banco de dados

O arquivo [database/schema.sql](/c:/Users/Unicesumar/Desktop/prova_programacao/prova_progama-o/prova_programacao/database/schema.sql) continua no projeto apenas como referência de estrutura das tabelas:

- `filmes`
- `clientes`
- `locacoes`

Observação: para suportar exclusão lógica na API, a entidade de `filmes` utiliza a coluna `ativo`. Se o seu banco ainda não tiver essa coluna, inclua algo como:

```sql
ALTER TABLE filmes ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT TRUE;
```

## Testes

```bash
npm run build
npm run test
npm run test:e2e
```
