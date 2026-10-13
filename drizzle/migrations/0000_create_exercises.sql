CREATE TABLE public.exercises (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_from int NOT NULL,
  day_to int NOT NULL,
  phase text NOT NULL,
  delivery text NOT NULL DEFAULT 'all',
  title text NOT NULL,
  focus text NOT NULL,
  description text NOT NULL,
  steps text[] NOT NULL DEFAULT '{}',
  duration_minutes int NOT NULL DEFAULT 5,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.exercises TO anon, authenticated;
GRANT ALL ON public.exercises TO service_role;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read exercises" ON public.exercises FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX exercises_day_idx ON public.exercises (day_from, day_to);