# Diagrama Entidade-Relacionamento (ER)

## MedAbrigo - Sistema de Gestao de Medicamentos em Abrigos Emergenciais

```mermaid
erDiagram
    CATEGORIES {
        uuid id PK
        varchar(100) name
        text description
        timestamp created_at
    }

    SHELTERS {
        uuid id PK
        varchar(255) name
        varchar(500) address
        decimal(10_8) latitude
        decimal(11_8) longitude
        integer capacity
        varchar(20) phone
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    MEDICINES {
        uuid id PK
        varchar(255) name
        text description
        uuid category_id FK
        boolean requires_prescription
        timestamp created_at
    }

    SHELTER_MEDICINES {
        uuid id PK
        uuid shelter_id FK
        uuid medicine_id FK
        integer quantity
        date expiry_date
        varchar(50) lot_number
        timestamp updated_at
    }

    MEDICINE_REQUESTS {
        uuid id PK
        uuid shelter_id FK
        uuid medicine_id FK
        decimal(10_8) user_latitude
        decimal(11_8) user_longitude
        integer quantity_requested
        request_status status
        timestamp created_at
    }

    CATEGORIES ||--o{ MEDICINES : "has"
    SHELTERS ||--o{ SHELTER_MEDICINES : "stocks"
    MEDICINES ||--o{ SHELTER_MEDICINES : "stored_in"
    SHELTERS ||--o{ MEDICINE_REQUESTS : "receives"
    MEDICINES ||--o{ MEDICINE_REQUESTS : "requested"
```

## Descricao das Entidades

### 1. CATEGORIES (Categorias)
Armazena as categorias de medicamentos para organizacao do estoque.
- **Exemplos**: Analgesicos, Antibioticos, Anti-inflamatorios, etc.

### 2. SHELTERS (Abrigos)
Armazena informacoes dos abrigos emergenciais incluindo geolocalizacao.
- **latitude/longitude**: Coordenadas para calculo de distancia (Haversine)
- **is_active**: Indica se o abrigo esta operacional

### 3. MEDICINES (Medicamentos)
Catalogo de medicamentos disponiveis no sistema.
- **requires_prescription**: Indica se necessita receita medica

### 4. SHELTER_MEDICINES (Estoque)
Tabela pivot que relaciona abrigos e medicamentos (N:N).
- **quantity**: Quantidade disponivel em estoque
- **expiry_date**: Data de validade do lote
- **lot_number**: Numero do lote para rastreabilidade

### 5. MEDICINE_REQUESTS (Solicitacoes)
Registra solicitacoes de medicamentos pelos usuarios.
- **user_latitude/longitude**: Localizacao do usuario no momento da solicitacao
- **status**: PENDING, APPROVED, COMPLETED, CANCELLED

## Relacionamentos

| Origem | Destino | Cardinalidade | Descricao |
|--------|---------|---------------|-----------|
| Categories | Medicines | 1:N | Uma categoria pode ter varios medicamentos |
| Shelters | Shelter_Medicines | 1:N | Um abrigo pode ter varios itens em estoque |
| Medicines | Shelter_Medicines | 1:N | Um medicamento pode estar em varios abrigos |
| Shelters | Medicine_Requests | 1:N | Um abrigo pode receber varias solicitacoes |
| Medicines | Medicine_Requests | 1:N | Um medicamento pode ter varias solicitacoes |

## Indices

Para otimizacao de consultas geograficas e buscas frequentes:

- `idx_shelters_location`: Indice composto em latitude/longitude
- `idx_shelters_is_active`: Filtragem rapida por abrigos ativos
- `idx_medicines_category`: Busca por categoria
- `idx_medicines_name`: Busca por nome do medicamento
- `idx_shelter_medicines_shelter`: Join com abrigo
- `idx_shelter_medicines_medicine`: Join com medicamento
- `idx_medicine_requests_status`: Filtragem por status
