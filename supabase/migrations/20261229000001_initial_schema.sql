-- Becoming You — initial schema, Row-Level Security policies, and profile trigger.
-- Designed for a standalone Supabase project (PostgreSQL 15+ with Supabase Auth).

-- ============================================================================
-- 1. User profiles (synced automatically from auth.users on sign-up)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  first_name text NOT NULL DEFAULT '',
  last_name text NOT NULL DEFAULT '',
  practice_type text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.profiles IS 'User profile details collected during registration and editable on /account. Owner-only.';

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Owners manage their profile" ON public.profiles;
CREATE POLICY "Owners manage their profile"
  ON public.profiles FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, first_name, last_name, practice_type, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'first_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'last_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'practice_type', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', '')
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 2. Public content: postpartum recovery exercises
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.exercises (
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
  video_youtube_id text,
  video_title text,
  video_channel text,
  video_start_seconds integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT exercises_video_id_format
    CHECK (video_youtube_id IS NULL OR video_youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  CONSTRAINT exercises_video_start_nonnegative
    CHECK (video_start_seconds >= 0)
);

COMMENT ON TABLE public.exercises IS 'Day-by-day postpartum recovery exercises, matched by day window and delivery type.';
COMMENT ON COLUMN public.exercises.video_youtube_id IS 'YouTube demonstration ID for the exercise; embeds use the privacy-enhanced player.';
COMMENT ON COLUMN public.exercises.video_start_seconds IS 'Start offset for the relevant demonstration within a longer video.';

CREATE INDEX IF NOT EXISTS exercises_day_idx ON public.exercises (day_from, day_to);

GRANT SELECT ON public.exercises TO anon, authenticated;
GRANT ALL ON public.exercises TO service_role;

ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read exercises" ON public.exercises;
CREATE POLICY "Anyone can read exercises"
  ON public.exercises FOR SELECT TO anon, authenticated
  USING (true);

-- ============================================================================
-- 3. Public content: Beyond Recovery workouts
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.workouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workout_type text NOT NULL CHECK (workout_type IN ('upper', 'lower', 'cardio', 'mix')),
  section text NOT NULL CHECK (section IN ('warmup', 'main', 'finisher', 'cooldown')),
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
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT workouts_video_id_format
    CHECK (video_youtube_id IS NULL OR video_youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  CONSTRAINT workouts_video_start_nonnegative
    CHECK (video_start_seconds >= 0)
);

COMMENT ON TABLE public.workouts IS 'Beyond Recovery strength and cardio workout library.';

GRANT SELECT ON public.workouts TO anon, authenticated;
GRANT ALL ON public.workouts TO service_role;

ALTER TABLE public.workouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read workouts" ON public.workouts;
CREATE POLICY "Anyone can read workouts"
  ON public.workouts FOR SELECT TO anon, authenticated
  USING (true);

-- ============================================================================
-- 4. User health data: BMI / weight tracker profiles & weigh-ins
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.tracker_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE DEFAULT auth.uid(),
  height_cm numeric(5,1) NOT NULL CHECK (height_cm > 0 AND height_cm < 300),
  pre_pregnancy_kg numeric(5,1) NOT NULL CHECK (pre_pregnancy_kg > 0 AND pre_pregnancy_kg < 500),
  desired_kg numeric(5,1) NOT NULL CHECK (desired_kg > 0 AND desired_kg < 500),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.tracker_profiles IS 'Height, pre-pregnancy weight and goal weight for the tracker. Health data, owner-only.';

CREATE TABLE IF NOT EXISTS public.weigh_ins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE DEFAULT auth.uid(),
  entry_date date NOT NULL,
  weight_kg numeric(5,1) NOT NULL CHECK (weight_kg > 0 AND weight_kg < 500),
  created_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.weigh_ins IS 'Dated weigh-ins for the tracker. Health data, owner-only.';

CREATE INDEX IF NOT EXISTS weigh_ins_user_date_idx ON public.weigh_ins (user_id, entry_date);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.tracker_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.weigh_ins TO authenticated;
GRANT ALL ON public.tracker_profiles TO service_role;
GRANT ALL ON public.weigh_ins TO service_role;

ALTER TABLE public.tracker_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weigh_ins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Owners manage their tracker profile" ON public.tracker_profiles;
CREATE POLICY "Owners manage their tracker profile"
  ON public.tracker_profiles FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "Owners manage their weigh-ins" ON public.weigh_ins;
CREATE POLICY "Owners manage their weigh-ins"
  ON public.weigh_ins FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- ============================================================================
-- 5. User activity data: Beyond Recovery moved days
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.workout_days (
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE DEFAULT auth.uid(),
  entry_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, entry_date)
);

COMMENT ON TABLE public.workout_days IS 'Days a signed-in user logged movement on Beyond Recovery. Owner-only.';

GRANT SELECT, INSERT, DELETE ON public.workout_days TO authenticated;
GRANT ALL ON public.workout_days TO service_role;

ALTER TABLE public.workout_days ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Owners manage their workout days" ON public.workout_days;
CREATE POLICY "Owners manage their workout days"
  ON public.workout_days FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- ============================================================================
-- 6. User bookings
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE DEFAULT auth.uid(),
  class_name text NOT NULL,
  practitioner text NOT NULL,
  date date NOT NULL,
  time time NOT NULL,
  location text NOT NULL DEFAULT 'Downtown Core',
  status text NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.bookings IS 'Studio session bookings per signed-in user. Owner-only.';

CREATE INDEX IF NOT EXISTS bookings_user_date_idx ON public.bookings (user_id, date);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.bookings TO authenticated;
GRANT ALL ON public.bookings TO service_role;

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Owners manage their bookings" ON public.bookings;
CREATE POLICY "Owners manage their bookings"
  ON public.bookings FOR ALL TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);
