ALTER TABLE public.exercises
  ADD COLUMN video_youtube_id text,
  ADD COLUMN video_title text,
  ADD COLUMN video_channel text,
  ADD COLUMN video_start_seconds integer NOT NULL DEFAULT 0;
ALTER TABLE public.exercises ADD CONSTRAINT exercises_video_id_format CHECK (video_youtube_id IS NULL OR video_youtube_id ~ '^[A-Za-z0-9_-]{11}$');
ALTER TABLE public.exercises ADD CONSTRAINT exercises_video_start_nonnegative CHECK (video_start_seconds >= 0);
COMMENT ON COLUMN public.exercises.video_youtube_id IS 'YouTube demonstration ID for the exercise; embeds use the privacy-enhanced player.';
COMMENT ON COLUMN public.exercises.video_start_seconds IS 'Start offset for the relevant demonstration within a longer video.';