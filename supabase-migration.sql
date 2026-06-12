-- Ejecuta este SQL en el SQL Editor de Supabase para crear la tabla de sesiones
-- Ve a: https://supabase.com/dashboard → tu proyecto → SQL Editor
-- q1p0w2o9e3i8
-- 1. Crear la tabla
CREATE TABLE IF NOT EXISTS sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  started_at BIGINT NOT NULL,
  finished_at BIGINT,
  answers JSONB DEFAULT '[]'::jsonb,
  question_ids INTEGER[] DEFAULT '{}'::integer[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Habilitar Row Level Security
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- 3. Políticas para permitir acceso público (anon key)
-- El panel del profesor está protegido por contraseña en el cliente
CREATE POLICY "Acceso público de lectura" ON sessions
  FOR SELECT USING (true);

CREATE POLICY "Acceso público de inserción" ON sessions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Acceso público de actualización" ON sessions
  FOR UPDATE USING (true);
