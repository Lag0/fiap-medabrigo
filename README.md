# MedAbrigo

Sistema de gestão de estoque de medicamentos em abrigos emergenciais para situações de desastres naturais.

## Sobre o Projeto

O **MedAbrigo** foi desenvolvido como parte do desafio **Global Solution 2025** da FIAP, com o tema **"Saúde Publica Inteligente"**.

O sistema permite que pessoas afetadas por desastres naturais (como as enchentes no Rio Grande do Sul) encontrem rapidamente o abrigo mais proximo que possui os medicamentos que necessitam, utilizando geolocalização.

### Problema

Durante desastres naturais, a distribuição de medicamentos em abrigos emergenciais e descentralizada e desorganizada, dificultando que pessoas encontrem os medicamentos que precisam.

### Solução

Uma aplicação web mobile-first que:

- Mostra abrigos próximos em um mapa interativo
- Permite buscar medicamentos específicos
- Calcula a distancia ate cada abrigo usando geolocalização
- Exibe o estoque disponível em cada abrigo

## Tecnologias

### Backend

- **Runtime**: Bun
- **Framework**: Fastify
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Validação**: Zod
- **Documentação API**: Swagger

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Estilização**: Tailwind CSS
- **Componentes**: Shadcn/UI
- **Estado**: TanStack React Query
- **Mapas**: Leaflet + React-Leaflet
- **Ícones**: Lucide React

## Estrutura do Projeto

```
fiap-gs2-sub/
├── backend/           # API REST com Fastify
│   └── src/
│       ├── db/        # Schema e conexao Drizzle
│       ├── modules/   # Módulos (categories, shelters, medicines, stock, search)
│       ├── utils/     # Utilitários (Haversine distance)
│       └── server.ts  # Servidor principal
├── web/               # Frontend Next.js
│   └── src/
│       ├── app/       # Rotas (pages)
│       ├── components/# Componentes React
│       ├── hooks/     # Custom hooks
│       ├── lib/       # API client e utils
│       └── types/     # TypeScript types
└── docs/              # Documentação
    ├── schema.sql     # DDL do banco de dados
    └── er-diagram.md  # Diagrama ER (Mermaid)
```

## Endpoints da API

| Método | Endpoint                     | Descrição                                    |
| ------ | ---------------------------- | -------------------------------------------- |
| GET    | `/api/v1/categories`         | Lista categorias                             |
| POST   | `/api/v1/categories`         | Cria categoria                               |
| GET    | `/api/v1/shelters`           | Lista abrigos (com filtro de geolocalização) |
| GET    | `/api/v1/shelters/:id`       | Detalhes do abrigo                           |
| POST   | `/api/v1/shelters`           | Cria abrigo                                  |
| GET    | `/api/v1/shelters/:id/stock` | Estoque do abrigo                            |
| GET    | `/api/v1/medicines`          | Lista medicamentos                           |
| POST   | `/api/v1/medicines`          | Cria medicamento                             |
| GET    | `/api/v1/stock`              | Lista estoque geral                          |
| POST   | `/api/v1/stock`              | Adiciona item ao estoque                     |
| PATCH  | `/api/v1/stock/:id`          | Atualiza quantidade                          |
| GET    | `/api/v1/search/medicines`   | Busca medicamentos por nome e localização    |

## Como Executar

### Pre-requisitos

- [Bun](https://bun.sh/) instalado
- [Docker](https://www.docker.com/) (para PostgreSQL)
- Node.js 20+ (para o frontend)

### 1. Clonar o repositório

```bash
git clone <repo-url>
cd fiap-gs2-sub
```

### 2. Iniciar o banco de dados

```bash
cd backend
docker compose up -d
```

### 3. Configurar variaveis de ambiente

```bash
# backend/.env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/medabrigo
PORT=3333
```

### 4. Executar migrations e seed

```bash
cd backend
bun install
bun db:push    # Aplica schema no banco
bun db:seed    # Popula dados de exemplo
```

### 5. Iniciar o backend

```bash
bun dev
```

O servidor estará disponível em `http://localhost:3333`
Swagger UI em `http://localhost:3333/docs`

### 6. Iniciar o frontend

```bash
cd web
bun install
bun dev
```

A aplicação estará disponível em `http://localhost:3000`

## Telas

### 1. Home

- Mapa interativo com abrigos próximos
- Lista de abrigos ordenada por distancia
- Botão para buscar medicamentos

### 2. Busca de Medicamentos

- Campo de busca por nome
- Resultados agrupados por abrigo
- Indicação de distancia e quantidade disponível

### 3. Detalhes do Abrigo

- Informações completas do abrigo
- Mapa de localização
- Lista de medicamentos em estoque
- Botoes para ligar e navegar (Google Maps)

## Entidades do Banco

1. **Categories** - Categorias de medicamentos
2. **Shelters** - Abrigos emergenciais
3. **Medicines** - Catalogo de medicamentos
4. **Shelter_Medicines** - Estoque (N:N)
5. **Medicine_Requests** - Solicitações de usuários

Ver diagrama ER completo em [docs/er-diagram.md](./docs/er-diagram.md)

## Plano de Testes

Ver documentação completa em [docs/test-plan.md](./docs/test-plan.md)

### Casos de Teste Resumo

| ID   | Cenário                | Entrada                   | Resultado Esperado           | Status |
| ---- | ---------------------- | ------------------------- | ---------------------------- | ------ |
| CT01 | Listar abrigos         | GET /shelters             | Lista de abrigos             | PASSOU |
| CT02 | Criar categoria        | POST /categories          | Categoria criada             | PASSOU |
| CT03 | Buscar por proximidade | GET /search/medicines     | Lista ordenada por distancia | PASSOU |
| CT04 | Validação de entrada   | POST sem nome obrigatório | Erro 400                     | PASSOU |
| CT05 | Listar estoque         | GET /shelters/:id/stock   | Lista de medicamentos        | PASSOU |

**Taxa de sucesso:** 100% (28 testes unitários + 3 testes manuais)

### Evidências

Screenshots disponíveis em `/docs/`:
- `GET Categories.png`
- `GET Medication.png`
- `GET Shelters.png`
- `GET Stock.png`

## Aluno

- **Nome:** Bruno Reis Lago
- **RM:** 86810

## Licença

Este projeto foi desenvolvido para fins acadêmicos como parte do curso de Engenharia de Software da FIAP.
