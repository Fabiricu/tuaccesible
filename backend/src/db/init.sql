-- Aseguramos que la extensión para UUID esté disponible (compatibilidad)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- DDL para la tabla de sesiones con tipos de datos corregidos
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    analyzed_url TEXT NOT NULL,
    score INT CHECK (score IS NULL OR (score >= 1 AND score <= 10)),
    comment TEXT,
    meeting_requested BOOLEAN DEFAULT FALSE,
    report_path TEXT,
    expires_at TIMESTAMPTZ DEFAULT (CURRENT_TIMESTAMP + INTERVAL '3 days'),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Creación de índices de rendimiento para optimizar búsquedas y purgas
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON sessions(created_at);