-- MedAbrigo Database Schema
-- Sistema de Gestao de Medicamentos em Abrigos Emergenciais
-- FIAP - Global Solution 2025

-- Drop tables if exist (for development)
DROP TABLE IF EXISTS medicine_requests CASCADE;
DROP TABLE IF EXISTS shelter_medicines CASCADE;
DROP TABLE IF EXISTS medicines CASCADE;
DROP TABLE IF EXISTS shelters CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TYPE IF EXISTS request_status;

-- Create enum type for request status
CREATE TYPE request_status AS ENUM ('PENDING', 'APPROVED', 'COMPLETED', 'CANCELLED');

-- Categories table
-- Stores medication categories (e.g., Analgesics, Antibiotics)
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Shelters table
-- Stores emergency shelter information with geolocation
CREATE TABLE shelters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    capacity INTEGER DEFAULT 0,
    phone VARCHAR(20),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Medicines table
-- Stores medication information
CREATE TABLE medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    requires_prescription BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Shelter Medicines table (Stock)
-- Pivot table storing medication stock per shelter
CREATE TABLE shelter_medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shelter_id UUID NOT NULL REFERENCES shelters(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 0,
    expiry_date DATE,
    lot_number VARCHAR(50),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Medicine Requests table
-- Stores user requests for medications at shelters
CREATE TABLE medicine_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shelter_id UUID NOT NULL REFERENCES shelters(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    user_latitude DECIMAL(10, 8) NOT NULL,
    user_longitude DECIMAL(11, 8) NOT NULL,
    quantity_requested INTEGER NOT NULL DEFAULT 1,
    status request_status NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX idx_shelters_location ON shelters(latitude, longitude);
CREATE INDEX idx_shelters_is_active ON shelters(is_active);
CREATE INDEX idx_medicines_category ON medicines(category_id);
CREATE INDEX idx_medicines_name ON medicines(name);
CREATE INDEX idx_shelter_medicines_shelter ON shelter_medicines(shelter_id);
CREATE INDEX idx_shelter_medicines_medicine ON shelter_medicines(medicine_id);
CREATE INDEX idx_medicine_requests_shelter ON medicine_requests(shelter_id);
CREATE INDEX idx_medicine_requests_status ON medicine_requests(status);

-- Comments on tables
COMMENT ON TABLE categories IS 'Categorias de medicamentos';
COMMENT ON TABLE shelters IS 'Abrigos emergenciais com informacoes de localizacao';
COMMENT ON TABLE medicines IS 'Medicamentos cadastrados no sistema';
COMMENT ON TABLE shelter_medicines IS 'Estoque de medicamentos por abrigo';
COMMENT ON TABLE medicine_requests IS 'Solicitacoes de medicamentos pelos usuarios';

-- ========================================
-- CONSULTAS SQL DE EXEMPLO
-- ========================================

-- 1. Buscar todos os abrigos ativos ordenados por nome
SELECT * FROM shelters WHERE is_active = true ORDER BY name;

-- 2. Buscar medicamentos por categoria
SELECT m.name, m.description, c.name AS category
FROM medicines m
JOIN categories c ON m.category_id = c.id
WHERE c.name = 'Analgesicos';

-- 3. Listar estoque de um abrigo especifico
SELECT s.name AS shelter, m.name AS medicine, sm.quantity, sm.expiry_date
FROM shelter_medicines sm
JOIN shelters s ON sm.shelter_id = s.id
JOIN medicines m ON sm.medicine_id = m.id
WHERE s.id = 'uuid-do-abrigo';

-- 4. Buscar abrigos com determinado medicamento em estoque
SELECT DISTINCT s.name, s.address, sm.quantity
FROM shelters s
JOIN shelter_medicines sm ON s.id = sm.shelter_id
JOIN medicines m ON sm.medicine_id = m.id
WHERE m.name ILIKE '%dipirona%' AND sm.quantity > 0;

-- 5. Relatorio de medicamentos proximos ao vencimento (30 dias)
SELECT s.name AS shelter, m.name AS medicine, sm.quantity, sm.expiry_date
FROM shelter_medicines sm
JOIN shelters s ON sm.shelter_id = s.id
JOIN medicines m ON sm.medicine_id = m.id
WHERE sm.expiry_date <= CURRENT_DATE + INTERVAL '30 days'
ORDER BY sm.expiry_date;
