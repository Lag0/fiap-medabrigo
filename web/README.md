# MedAbrigo - Frontend

Interface web responsiva (mobile-first) para o sistema de gestao de medicamentos em abrigos emergenciais.

## Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** Tailwind CSS + Shadcn/UI
- **State Management:** TanStack Query
- **Mapas:** Leaflet + React-Leaflet
- **Icones:** Lucide React
- **TypeScript:** v5

## Pre-requisitos

- [Bun](https://bun.sh/) >= 1.0 ou Node.js >= 18
- Backend rodando em `http://localhost:3333`

## Instalacao

```bash
# Instalar dependencias
bun install
```

## Configuracao

Crie um arquivo `.env.local` na raiz do frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333/api/v1
```

## Executar

### Desenvolvimento

```bash
bun run dev
```

A aplicacao estara disponivel em `http://localhost:3000`

### Producao

```bash
bun run build
bun run start
```

## Paginas

| Rota | Descricao |
|------|-----------|
| `/` | Home - Mapa com abrigos proximos |
| `/buscar` | Busca de medicamentos por nome |
| `/abrigos` | Lista completa de abrigos |
| `/abrigo/[id]` | Detalhes e estoque do abrigo |
| `/categorias` | Medicamentos por categoria |

## Funcionalidades

- Geolocalizacao automatica do usuario
- Mapa interativo com marcadores de abrigos
- Busca de medicamentos com resultados por proximidade
- Layout responsivo (mobile-first)
- Navegacao integrada (Google Maps)
- Contato direto via telefone

## Estrutura

```
src/
├── app/                    # Rotas (App Router)
│   ├── page.tsx           # Home
│   ├── buscar/            # Busca
│   ├── abrigos/           # Lista de abrigos
│   ├── abrigo/[id]/       # Detalhes
│   └── categorias/        # Categorias
├── components/
│   ├── ui/                # Componentes Shadcn
│   ├── map.tsx            # Mapa Leaflet
│   ├── navbar.tsx         # Navegacao
│   ├── shelter-card.tsx   # Card de abrigo
│   └── medicine-item.tsx  # Item de medicamento
├── hooks/
│   └── use-location.ts    # Hook de geolocalizacao
├── lib/
│   ├── api.ts             # Cliente API
│   └── utils.ts           # Utilitarios
└── types/
    └── index.ts           # Tipos TypeScript
```

## Scripts

```bash
bun run dev      # Desenvolvimento
bun run build    # Build de producao
bun run start    # Iniciar producao
bun run lint     # Verificar codigo
```

## Componentes UI

O projeto utiliza [Shadcn/UI](https://ui.shadcn.com/) com os seguintes componentes:

- Button, Badge, Card
- Input, Separator
- Dialog, Sheet
- Skeleton (loading states)
