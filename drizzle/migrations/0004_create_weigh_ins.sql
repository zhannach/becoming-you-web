-- Tracker data: one profile per account and any number of dated weigh-ins.
-- Health data: rows are readable and writable only by the account that owns them.

CREATE TABLE public.tracker_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE DEFAULT auth.uid(),
  height_cm numeric(5,1) NOT NULL CHECK (height_cm > 0 AND height_cm < 300),
  pre_pregnancy_kg numeric(5,1) NOT NULL CHECK (pre_pregnancy_kg > 0 AND pre_pregnancy_kg < 500),
  desired_kg numeric(5,1) NOT NULL CHECK (desired_kg > 0 AND desired_kg < 500),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.weigh_ins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  entry_date date NOT NULL,
  weight_kg numeric(5,1) NOT NULL CHECK (weight_kg > 0 AND weight_kg < 500),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX weigh_ins_user_date_idx ON public.weigh_ins (user_id, entry_date);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.tracker_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.weigh_ins TO authenticated;
GRANT ALL ON public.tracker_profiles TO service_role;
GRANT ALL ON public.weigh_ins TO service_role;

ALTER TABLE public.tracker_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weigh_ins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners manage their tracker profile"
  ON public.tracker_profiles FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Owners manage their weigh-ins"
  ON public.weigh_ins FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

COMMENT ON TABLE public.tracker_profiles IS 'Height, pre-pregnancy weight and goal weight for the tracker. Health data, owner-only.';
COMMENT ON TABLE public.weigh_ins IS 'Dated weigh-ins for the tracker. Health data, owner-only.';
