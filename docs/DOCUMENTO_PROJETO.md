# MedAbrigo - Documentação Completa do Projeto

## Global Solution 2025 - FIAP
### Tema: Saúde Pública Inteligente

---

**Aluno:** Bruno Reis Lago
**RM:** 86810
**Curso:** Engenharia de Software
**Data:** Novembro 2025

---

## Sumário

1. [Contexto e Justificativa](#1-contexto-e-justificativa)
2. [O Problema](#2-o-problema)
3. [A Solução: MedAbrigo](#3-a-solução-medabrigo)
4. [Impacto Econômico e Social](#4-impacto-econômico-e-social)
5. [KPIs e Métricas](#5-kpis-e-métricas)
6. [Arquitetura Técnica](#6-arquitetura-técnica)
7. [Entregas do Projeto](#7-entregas-do-projeto)
8. [Referências](#8-referências)

---

## 1. Contexto e Justificativa

### 1.1 Mudanças Climáticas e Saúde Pública

A Organização Mundial da Saúde (OMS) oficializou em maio de 2024 que as **mudanças climáticas são uma das maiores ameaças à saúde global**. Dos 15 indicadores que monitoram riscos à saúde relacionados às mudanças climáticas, **10 atingiram novos recordes** na última medição.

A Organização Internacional do Trabalho (OIT), no Dia Mundial de Segurança e Saúde no Trabalho 2024, priorizou o tema **"Os impactos das mudanças climáticas sobre a segurança e a saúde ocupacional"**, alertando sobre os riscos crescentes para a população.

### 1.2 O Desastre do Rio Grande do Sul - 2024

Entre abril e maio de 2024, o Rio Grande do Sul enfrentou o **maior desastre ambiental de sua história**. As precipitações mensais acumuladas alcançaram:

- **Abril:** 667 mm (4x acima do esperado)
- **Maio:** 803 mm (4x acima do esperado)

Em 2 de maio de 2024, **8 das 10 cidades com maior volume de chuvas no mundo em 24 horas eram do RS**, segundo o site Ogimet.

#### Números do Desastre

| Indicador | Valor |
|-----------|-------|
| Municípios afetados | **478** (96% do total do estado) |
| Pessoas afetadas | **2.398.255** |
| Óbitos confirmados | **183** |
| Feridos | **806** |
| Desaparecidos | **23** |
| Abrigos temporários | **830** |
| Pessoas desabrigadas | **79.000+** |
| Pessoas ainda em abrigos (após 6 meses) | **1.791** |

*Fonte: Defesa Civil RS, SOS Rio Grande do Sul*

### 1.3 O Brasil e os Eventos Climáticos Extremos

O Brasil tem enfrentado um aumento significativo de eventos climáticos extremos:

- **R$ 46 bilhões** em prejuízos causados por eventos climáticos extremos (FIEMG, 2025)
- **R$ 127 bilhões** em perdas potenciais no faturamento dos setores produtivos
- O custo de catástrofes naturais **mais que dobrou desde os anos 1980**, passando de 0,08% para 0,22% do PIB mundial

---

## 2. O Problema

### 2.1 Colapso do Sistema de Saúde em Desastres

O desastre do RS expôs fragilidades críticas no sistema de saúde:

| Impacto | Número |
|---------|--------|
| Estabelecimentos de saúde afetados | **~3.000** |
| Estabelecimentos com danos reportados | **448** |
| Unidades de Atenção Primária afetadas | **353** |
| Unidades de Atenção Especializada afetadas | **95** |
| Imóveis de saúde perdidos | **266** (em 81 municípios) |

*Fonte: SES-RS, Fiocruz*

### 2.2 Impacto na Saúde da População

Os desastres climáticos com inundações produzem aumento de diversas doenças:

**Dados do RS pós-enchentes (abril-julho 2024):**
- **7.129** notificações de leptospirose
- **675** casos confirmados
- **26** óbitos por leptospirose
- Transtornos mentais relacionados ao trabalho: **de 141 casos (2022) para 626 (2024)** - aumento de 344%

### 2.3 O Problema Central: Gestão de Medicamentos em Abrigos

Durante desastres naturais, a distribuição de medicamentos em abrigos emergenciais é:

- **Descentralizada** - Cada abrigo opera de forma independente
- **Desorganizada** - Sem controle efetivo de estoque
- **Inacessível** - Vítimas não sabem onde encontrar medicamentos específicos
- **Ineficiente** - Desperdício por vencimento e má distribuição

**Cenário Real:**
> Uma pessoa diabética desabrigada precisa de insulina. Ela está em um abrigo que não possui o medicamento. Outro abrigo a 3km tem insulina em estoque, mas ela não tem como saber disso. Enquanto isso, o tempo passa e sua saúde se deteriora.

---

## 3. A Solução: MedAbrigo

### 3.1 Visão Geral

O **MedAbrigo** é um sistema de gestão de estoque de medicamentos em abrigos emergenciais que utiliza **geolocalização** para conectar pessoas afetadas por desastres aos medicamentos que necessitam.

### 3.2 Funcionalidades Principais

#### Para Vítimas/Usuários:
1. **Busca por Medicamentos** - Digite o nome do medicamento e encontre onde está disponível
2. **Localização por GPS** - Encontre o abrigo mais próximo automaticamente
3. **Navegação Integrada** - Rotas via Google Maps até o abrigo
4. **Informações em Tempo Real** - Quantidade disponível, telefone, endereço

#### Para Gestores de Abrigos:
1. **Controle de Estoque** - Registre entradas e saídas de medicamentos
2. **Alertas de Validade** - Evite desperdício de medicamentos vencidos
3. **Visibilidade Regional** - Saiba o que outros abrigos possuem

### 3.3 Diferenciais

| Característica | Benefício |
|---------------|-----------|
| **Mobile-First** | Funciona em qualquer celular com internet |
| **Geolocalização** | Encontra abrigos mais próximos automaticamente |
| **Tempo Real** | Estoque atualizado instantaneamente |
| **Offline-Ready** | Dados básicos disponíveis sem internet |
| **Open Source** | Pode ser adaptado para outras emergências |

### 3.4 Fluxo do Usuário

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Usuário abre   │────▶│  Sistema obtém   │────▶│  Busca por      │
│  o aplicativo   │     │  localização GPS │     │  medicamento    │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                                          │
                                                          ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Navega até     │◀────│  Visualiza       │◀────│  Sistema mostra │
│  o abrigo       │     │  detalhes        │     │  abrigos próximos│
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

---

## 4. Impacto Econômico e Social

### 4.1 Custo do Desastre para a Saúde

O custo total das enchentes de 2024 para o setor de saúde do RS foi estimado em **R$ 1,5 bilhão**.

#### Composição dos Custos:
- Reconstrução de unidades de saúde
- Perda de equipamentos e insumos
- Atendimentos emergenciais adicionais
- Tratamento de doenças decorrentes (leptospirose, transtornos mentais)
- Campanhas de vacinação emergenciais

### 4.2 Impacto Econômico Geral

| Setor | Impacto |
|-------|---------|
| Postos de trabalho atingidos | **334.600** (13,7% dos municípios afetados) |
| Estabelecimentos atingidos | **23.300** |
| Perda de empregos em maio/2024 | **22.000** |
| Queda na produção industrial RS (maio) | **-26,2%** |
| Queda no setor de serviços RS (maio) | **-15,1%** |

### 4.3 Potencial de Economia com o MedAbrigo

#### Cenário: Implementação em 100 abrigos

| Métrica | Sem Sistema | Com MedAbrigo | Economia |
|---------|-------------|---------------|----------|
| Tempo médio para encontrar medicamento | 4-6 horas | 15-30 min | **90%** |
| Medicamentos desperdiçados por vencimento | 15-20% | 3-5% | **75%** |
| Deslocamentos desnecessários | Alto | Mínimo | **80%** |
| Coordenação entre abrigos | Manual/Telefone | Automática | **95%** |

#### Projeção de Impacto:
- **Redução de 90% no tempo** para localizar medicamentos específicos
- **Economia de R$ 150-300 mil** em medicamentos não desperdiçados (por evento)
- **Redução de 80% nos deslocamentos** desnecessários de pessoas fragilizadas
- **Melhoria na coordenação** entre abrigos e órgãos de saúde

### 4.4 Investimentos em Saúde Inteligente no Brasil

O governo federal está investindo em tecnologia para saúde:

- **R$ 4,5 bilhões** em rede de hospitais e serviços inteligentes do SUS
- **14 UTIs automatizadas** nas 5 regiões do país
- Expectativa de **redução de 25%** no tempo de espera em emergências

O MedAbrigo se alinha a essa visão de **Saúde Pública Inteligente**, aplicando tecnologia para resolver problemas reais em situações de emergência.

---

## 5. KPIs e Métricas

### 5.1 Indicadores de Desempenho do Sistema

| KPI | Descrição | Meta |
|-----|-----------|------|
| **Tempo de Resposta** | Tempo para encontrar medicamento | < 30 segundos |
| **Taxa de Sucesso** | Buscas que encontram medicamento | > 85% |
| **Precisão GPS** | Distância calculada vs real | < 100m de erro |
| **Disponibilidade** | Uptime do sistema | > 99% |
| **Cobertura** | Abrigos cadastrados/total | > 90% |

### 5.2 Indicadores de Impacto Social

| Indicador | Medição |
|-----------|---------|
| **Pessoas atendidas** | Número de buscas realizadas |
| **Medicamentos localizados** | Buscas com resultado positivo |
| **Deslocamentos evitados** | Buscas que encontram em abrigo atual |
| **Tempo economizado** | Média de tempo vs método tradicional |

### 5.3 Indicadores de Gestão de Estoque

| Indicador | Fórmula | Objetivo |
|-----------|---------|----------|
| **Giro de Estoque** | Saídas / Estoque Médio | Otimizar distribuição |
| **Taxa de Vencimento** | Vencidos / Total | < 5% |
| **Cobertura de Estoque** | Itens disponíveis / Demanda | > 80% |
| **Tempo de Reposição** | Alerta até reposição | < 24h |

---

## 6. Arquitetura Técnica

### 6.1 Stack Tecnológico

#### Backend
| Tecnologia | Função |
|------------|--------|
| **Bun** | Runtime JavaScript rápido e moderno |
| **Fastify** | Framework web de alta performance |
| **PostgreSQL** | Banco de dados relacional |
| **Drizzle ORM** | ORM type-safe para TypeScript |
| **Zod** | Validação de schemas |
| **Swagger** | Documentação da API |

#### Frontend
| Tecnologia | Função |
|------------|--------|
| **Next.js 15** | Framework React com SSR |
| **Tailwind CSS** | Estilização utilitária |
| **Shadcn/UI** | Componentes acessíveis |
| **TanStack Query** | Gerenciamento de estado servidor |
| **Leaflet** | Mapas interativos |
| **Lucide** | Ícones |

### 6.2 Modelo de Dados

```
┌─────────────┐     ┌─────────────────────┐     ┌─────────────┐
│ Categories  │     │  Shelter_Medicines  │     │  Shelters   │
├─────────────┤     ├─────────────────────┤     ├─────────────┤
│ id          │     │ id                  │     │ id          │
│ name        │     │ shelter_id (FK)     │────▶│ name        │
│ description │     │ medicine_id (FK)    │     │ address     │
└─────────────┘     │ quantity            │     │ latitude    │
       │            │ expiration_date     │     │ longitude   │
       │            └─────────────────────┘     │ phone       │
       ▼                     │                  │ is_active   │
┌─────────────┐              │                  └─────────────┘
│ Medicines   │◀─────────────┘
├─────────────┤
│ id          │
│ name        │
│ category_id │
│ description │
│ dosage      │
└─────────────┘
```

### 6.3 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/v1/shelters` | Lista abrigos (com geolocalização) |
| GET | `/api/v1/shelters/:id` | Detalhes do abrigo |
| GET | `/api/v1/shelters/:id/stock` | Estoque do abrigo |
| POST | `/api/v1/shelters` | Cria abrigo |
| GET | `/api/v1/medicines` | Lista medicamentos |
| POST | `/api/v1/medicines` | Cria medicamento |
| GET | `/api/v1/categories` | Lista categorias |
| POST | `/api/v1/categories` | Cria categoria |
| GET | `/api/v1/stock` | Lista estoque geral |
| POST | `/api/v1/stock` | Adiciona ao estoque |
| PATCH | `/api/v1/stock/:id` | Atualiza quantidade |
| GET | `/api/v1/search/medicines` | **Busca medicamentos por proximidade** |

---

## 7. Entregas do Projeto

### 7.1 Modelo de Banco de Dados

- [x] **Diagrama ER** com 5 entidades e relacionamentos
- [x] **Script SQL** com CREATE TABLE, PKs e FKs
- [x] **5 consultas SQL** para simulação de uso

### 7.2 Implementação da API

- [x] **12 endpoints funcionais** (GET, POST, PUT, PATCH, DELETE)
- [x] **Arquitetura em camadas** (Controller → Service → Repository)
- [x] **Documentação Swagger** completa

### 7.3 Plano de Testes

- [x] **5 casos de teste** documentados
- [x] **28 testes unitários** automatizados
- [x] **Evidências** em screenshots

### 7.4 Frontend Mobile

- [x] **4 telas funcionais** (Home, Busca, Detalhes, Lista)
- [x] **Layout responsivo** mobile-first
- [x] **Integração completa** com a API

---

## 8. Referências

### Fontes Governamentais e Institucionais

1. **Defesa Civil RS** - Boletins oficiais sobre impacto das enchentes (2024)
2. **SOS Rio Grande do Sul** - sosenchentes.rs.gov.br
3. **Ministério da Saúde** - Investimentos em saúde inteligente (2025)
4. **IBGE** - Pesquisa Especial sobre Enchentes RS 2024
5. **BID/Banco Mundial** - Avaliação de Efeitos e Impactos das Inundações no RS

### Fontes Científicas

6. **SciELO/RBSO** - "Eventos climáticos extremos no RS e impactos na Saúde dos Trabalhadores" (2025)
7. **Fiocruz** - Observatório de Clima e Saúde
8. **OMS** - Climate change and health (WHA77, 2024)
9. **OIT** - World Day for Safety and Health at Work Report (2024)
10. **The Lancet** - Countdown on health and climate change (2024)

### Dados Econômicos

11. **IPEA** - Nota Técnica sobre empresas e postos de trabalho atingidos
12. **FIEMG** - Estudo sobre prejuízos de eventos climáticos (2025)
13. **Secretaria da Fazenda RS** - Boletim Econômico-Tributário

---

## Anexos

### Links do Projeto

- **Repositório GitHub:** https://github.com/Lag0/fiap-medabrigo
- **Deploy Frontend:** https://fiap-medabrigo.vercel.app/
- **Documentação API:** http://localhost:3333/docs (local)

### Contato

**Bruno Reis Lago**
RM: 86810
FIAP - Engenharia de Software

---

*Este documento foi elaborado como parte do desafio Global Solution 2025 da FIAP, com o tema "Saúde Pública Inteligente".*
