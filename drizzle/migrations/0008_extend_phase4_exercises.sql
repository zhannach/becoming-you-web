-- Phase 4 · Strengthen (days 84–365) had only two exercises, unchanged for 280 days.
-- This adds nine exercises with day windows so the routine progresses from
-- foundation strength (days 84–125) to single-leg, overhead and anti-gravity work
-- (day 126 onward), plus low-impact cardio and a running-readiness check.
--
-- Evidence base (from standard guidance; not re-checked against primary sources when written):
--   * Strength before impact, and readiness testing before running (not before about
--     12 weeks): Goom, Donnelly & Brockwell 2019, "Returning to running postnatally".
--   * Progressive resistance training and low-impact aerobic activity after the
--     postnatal check: UK CMO 2019 guidelines; ACOG Committee Opinion 804 (2020).
--   * Pelvic floor training remains the base for loading: Cochrane review, Woodley et al. 2020.
-- Videos were checked to exist on YouTube (oEmbed); presenter credentials were not verified.
-- Start offsets are 0. Safe to re-run: rows are inserted only when the title is not
-- already in the phase.

-- 1. Hand the knee side plank over to the full version.
UPDATE public.exercises SET day_to = 125 WHERE title = 'Side plank on knees' AND day_from = 84 AND day_to = 365;

-- 2. New exercises.
INSERT INTO public.exercises
  (day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
   video_youtube_id, video_title, video_channel, video_start_seconds)
SELECT v.* FROM (VALUES
(84, 183, 'Phase 4 · Strengthen', 'all', 'Reverse lunge', 'Strength',
 'A single-leg-biased exercise that builds the glutes and thighs while training pelvic control. It is the next step after sit-to-stand and squats and mirrors walking, stairs and carrying on one leg.',
 ARRAY['Stand tall, feet hip-width, holding a support if needed.','Breathe in, step one foot back and lower until both knees are about 90°.','Breathe out, lift the pelvic floor and push through the front heel to stand.','8 reps each leg. Add light dumbbells when it feels easy.'],
 5, 3, '2rQlrfNqK3k', 'Postnatal Exercises: reverse lunge', 'Physioadvantage', 0),

(84, 183, 'Phase 4 · Strengthen', 'all', 'Bent-over row', 'Upper body',
 'Pulling strength for the upper back and shoulders, which carry the load of feeding, lifting and carrying. A hinged position also trains the glutes and core to hold a stable trunk.',
 ARRAY['Hold light dumbbells and hinge at the hips with a long spine.','Breathe in, then breathe out as you pull the elbows back towards the ribs.','Lower with control and keep the neck relaxed.','10 reps, 2 sets. Rest a hand on a chair if you need support.'],
 5, 4, 'wEea7TD3x3Q', 'Bent Over Dumbbell Row', 'Dr. Allison Pelvic Floor Physical Therapist + CEO', 0),

(84, 125, 'Phase 4 · Strengthen', 'all', 'Hip thrust', 'Strength',
 'Loads the glutes more than a floor bridge. Strong glutes support the pelvis and lower back and prepare you for running and lifting.',
 ARRAY['Rest your upper back on a sofa or bench, feet flat, knees bent.','Breathe out and lift the pelvic floor as you drive the hips up.','Pause at the top with ribs down, not arching.','Lower slowly. 10 reps, 2 sets. Add a weight on the hips later.'],
 5, 5, 'CSvYXVjwKgE', 'Hip thrust tutorial: prenatal + postpartum', 'Dr. Christina Jahrling', 0),

(84, 125, 'Phase 4 · Strengthen', 'all', 'Forearm plank progression', 'Deep core',
 'A staged return to planks. Starting incline and building to the floor lets the deep core and pelvic floor adapt without belly doming or pressure symptoms.',
 ARRAY['Start with hands on a counter or forearms on a wall or sofa.','Breathe out, draw the lower belly in and hold a straight line.','Hold 15–30 seconds, breathing normally.','Lower the surface height only when you can hold 30 seconds with no doming.'],
 5, 6, '-mUcvetZmD4', 'Post Pregnancy Plank Progression | Physio Room Co', 'Physio Room Co', 0),

(84, 365, 'Phase 4 · Strengthen', 'all', 'Low-impact cardio (no jumping)', 'Cardio',
 'Builds fitness without the impact of running or jumping on the pelvic floor. Aim for moderate effort where you can still talk. National guidelines recommend building towards about 150 minutes a week of moderate activity.',
 ARRAY['Warm up with 2 minutes of easy marching.','Follow the low-impact routine: step touches, squats, knee lifts.','Breathe steadily and lower the intensity if you notice leaks or heaviness.','Finish with 2 minutes of walking and stretching.'],
 15, 8, 'YUq5F4ArHd4', '15 Minute Postpartum Low Impact Cardio Workout - no jumping - Lauren Fitter', 'Lauren Fitter', 0),

(98, 365, 'Phase 4 · Strengthen', 'all', 'Running readiness check', 'Return to running',
 'Running puts several times body weight through the pelvic floor and hips. Physiotherapists screen strength, balance and symptoms first. Most guidance advises not starting before about 12 weeks, and only after you pass strength and symptom checks.',
 ARRAY['Watch the screen and try each test slowly, one at a time.','Look for leaking, heaviness, pain or doming during each test.','If any test fails, keep strengthening and retest in 2–3 weeks.','If you have leaking or heaviness at rest, see a pelvic health physiotherapist before running.'],
 3, 9, 'J4iI28PySGU', 'Postpartum Running | A 7-Part Physiotherapy Screen to Check to Running Readiness', 'Alina Kennedy', 0),

(126, 365, 'Phase 4 · Strengthen', 'all', 'Half-kneeling overhead press', 'Upper body',
 'Presses overhead from a kneeling position, which challenges the core and pelvis to stay stable. It prepares you for lifting a toddler and carrying heavier loads.',
 ARRAY['Kneel on one knee, the other foot forward, holding a light dumbbell at the shoulder.','Breathe out, lift the pelvic floor and press the weight overhead.','Keep the ribs down and avoid arching the lower back.','8 reps each side, 2 sets.'],
 5, 10, 'qrrPKxabTns', 'Half Kneeling Overhead Press for Pelvic Floor & Core Strength', 'Pelvic Floor Physical Therapy | Dr. Carly Oberbeck', 0),

(126, 365, 'Phase 4 · Strengthen', 'all', 'Single-leg Romanian deadlift', 'Strength',
 'Trains balance, hamstrings and glutes on one leg while the core and pelvic floor keep the pelvis level. It is a core demand for running and walking uphill.',
 ARRAY['Stand on one leg with a soft knee, holding a light dumbbell if comfortable.','Breathe in, then breathe out as you hinge forward, back leg trailing.','Keep your hips level and your spine long.','Return to standing. 8 reps each side.'],
 5, 11, 'Q5Yjo1paTJY', 'Dumbbell Single Leg RDL for Pelvic Floor & Core Strength', 'Pelvic Floor Physical Therapy | Dr. Carly Oberbeck', 0),

(126, 365, 'Phase 4 · Strengthen', 'all', 'Full side plank', 'Deep core',
 'The full version of the knee side plank. It trains the obliques and hip stabilisers that keep the pelvis steady when you carry on one side or run.',
 ARRAY['Lie on your side, forearm under the shoulder, legs straight.','Breathe out, lift the pelvic floor and raise the hips into a straight line.','Hold 15–30 seconds, breathing normally.','2–3 holds each side. Return to knee version if form drops.'],
 5, 12, 'FwbhtRs8uj4', 'Complete Physio – 16: Simple Side Plank with Progressions', 'Complete Physio', 0)
) AS v(day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
       video_youtube_id, video_title, video_channel, video_start_seconds)
WHERE NOT EXISTS (
  SELECT 1 FROM public.exercises e WHERE e.title = v.title AND e.phase = v.phase
);
