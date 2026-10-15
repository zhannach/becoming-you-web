CREATE TABLE public.workouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workout_type text NOT NULL CHECK (workout_type IN ('upper','lower','cardio','mix')),
  section text NOT NULL CHECK (section IN ('warmup','main','finisher','cooldown')),
  title text NOT NULL,
  primary_muscles text[] NOT NULL DEFAULT '{}',
  secondary_muscles text[] NOT NULL DEFAULT '{}',
  dose text NOT NULL,
  steps text[] NOT NULL DEFAULT '{}',
  video_youtube_id text,
  video_title text,
  video_channel text,
  video_start_seconds integer NOT NULL DEFAULT 0,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.workouts TO anon, authenticated;
GRANT ALL ON public.workouts TO service_role;
ALTER TABLE public.workouts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read workouts" ON public.workouts FOR SELECT TO anon, authenticated USING (true);