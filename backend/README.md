# MedAbrigo - Backend

API RESTful para o sistema de gestao de medicamentos em abrigos emergenciais.

## Stack

- **Runtime:** Bun
- **Framework:** Fastify
- **ORM:** Drizzle ORM
- **Database:** PostgreSQL
- **Validacao:** Zod
- **Documentacao:** Swagger (OpenAPI 3.0)

## Pre-requisitos

- [Bun](https://bun.sh/) >= 1.0
- PostgreSQL >= 14 (ou Docker)

## Instalacao

```bash
# Instalar dependencias
bun install
```

## Configuracao

Crie um arquivo `.env` na raiz do backend:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/medabrigo
PORT=3333
```

## Banco de Dados

### Iniciar PostgreSQL (Docker)

```bash
docker compose up -d
```

### Aplicar Schema

```bash
bun run db:push
```

### Popular com Dados de Exemplo

```bash
bun run db:seed
```

## Executar

### Desenvolvimento

```bash
bun run dev
```

### Producao

```bash
bun run start
```

## Endpoints

O servidor estara disponivel em `http://localhost:3333`

### Documentacao Swagger

Acesse `http://localhost:3333/docs` para a documentacao interativa.

### Principais Endpoints

| Metodo | Endpoint | Descricao |
|--------|----------|-----------|
| GET | `/api/v1/shelters` | Lista abrigos |
| GET | `/api/v1/shelters/:id` | Detalhes do abrigo |
| POST | `/api/v1/shelters` | Cria abrigo |
| GET | `/api/v1/shelters/:id/stock` | Estoque do abrigo |
| GET | `/api/v1/categories` | Lista categorias |
| POST | `/api/v1/categories` | Cria categoria |
| GET | `/api/v1/medicines` | Lista medicamentos |
| GET | `/api/v1/search/medicines` | Busca por proximidade |

## Arquitetura

```
src/
├── config/          # Configuracoes
├── db/
│   ├── schema.ts    # Definicao das tabelas (Drizzle)
│   ├── seed.ts      # Dados de exemplo
│   └── index.ts     # Conexao com banco
├── modules/
│   ├── category/    # CRUD de categorias
│   ├── medicine/    # CRUD de medicamentos
│   ├── shelter/     # CRUD de abrigos
│   ├── stock/       # Gestao de estoque
│   └── search/      # Busca por proximidade
├── plugins/
│   └── swagger.ts   # Configuracao Swagger
├── utils/
│   └── geo.ts       # Calculo de distancia (Haversine)
└── server.ts        # Servidor principal
```

## Scripts

```bash
bun run dev      # Desenvolvimento com hot-reload
bun run start    # Producao
bun run db:push  # Aplicar schema no banco
bun run db:seed  # Popular banco com dados
bun test         # Executar testes unitarios
```

## Testes

Os testes unitarios foram implementados usando **Bun Test** (compativel com Vitest).

### Executar Testes

```bash
bun test
```

### Estrutura de Testes

```
src/tests/
├── setup.ts              # Configuracao do servidor de teste
├── health.test.ts        # Testes do health check
├── categories.test.ts    # Testes de categorias
├── medicines.test.ts     # Testes de medicamentos
├── shelters.test.ts      # Testes de abrigos
├── stock.test.ts         # Testes de estoque
└── search.test.ts        # Testes de busca
```

### Resultado

```
bun test v1.3.3

 28 pass
 0 fail
 44 expect() calls
Ran 28 tests across 6 files. [184.00ms]
```
