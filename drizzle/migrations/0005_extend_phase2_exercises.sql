-- Phase 2 · Reconnect (days 15–41) had only three exercises repeated every day.
-- This adds nine exercises and gives each a day window, so the daily routine
-- rotates as recovery progresses (staples every day, progressions in sequence).
--
-- Evidence base:
--   * Pelvic floor muscle training + the "Knack": Cochrane review, Woodley et al. 2020
--     (PFMT prevents/treats postnatal urinary incontinence).
--   * Gradual return to walking and low-load activity: ACOG Committee Opinion 804 (2020);
--     UK Chief Medical Officers' physical activity guidelines (2019), postpartum section.
--   * Deep-core (transversus abdominis) progressions, adductor co-activation, hip and
--     thoracic mobility: standard postnatal physiotherapy practice (CSP / POGP guidance).
-- Videos were checked to exist on YouTube (oEmbed) and are embedded through the
-- privacy-enhanced player by ExerciseVideo. Start offsets are 0 (whole clip).
-- Safe to re-run: rows are inserted only when the title is not already in Phase 2.

-- 1. Narrow the two existing Phase 2 progressions so they hand over to new ones.
UPDATE public.exercises SET day_to = 23 WHERE title = 'Heel slides'  AND day_from = 15 AND day_to = 41;
UPDATE public.exercises SET day_to = 21 WHERE title = 'Pelvic tilts' AND day_from = 15 AND day_to = 41;

-- 2. New exercises.
INSERT INTO public.exercises
  (day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
   video_youtube_id, video_title, video_channel, video_start_seconds)
SELECT v.* FROM (VALUES
(15, 41, 'Phase 2 · Reconnect', 'all', 'The Knack: brace before you cough', 'Pelvic floor',
 'A pelvic floor "pre-contraction" you use in daily life. Lifting just before a cough, sneeze, laugh or lift reduces leaks and protects healing tissue. It is the everyday application of pelvic floor training, which has strong evidence for postnatal bladder control.',
 ARRAY['Sit or stand tall and breathe out.','Gently lift the pelvic floor, as if stopping wind and urine, about 30% effort.','Keep the lift on while you cough, sneeze, laugh or lift your baby.','Release fully afterwards. Practise 5 times now, then use it all day.'],
 2, 4, 'cSBd7tn0SeI', 'How to Instantly STOP Bladder Leaks and Get ''The Knack''', 'Michelle Kenway', 0),

(15, 41, 'Phase 2 · Reconnect', 'all', 'Gentle walking', 'Cardio',
 'Walking is the best-supported first cardiovascular activity after birth. It supports circulation, mood, sleep and gradual return of fitness without loading the pelvic floor or abdominal wall. Build time slowly and let symptoms guide you.',
 ARRAY['Start with 5–10 minutes at an easy pace, with the pram if you like.','Stand tall, relax your shoulders and let your arms swing.','Add 2–5 minutes every few days if you feel no heaviness, leaking or pain.','Stop and rest if you notice pelvic heaviness, bleeding that increases, or wound pain.'],
 10, 10, 'MYzANmx88JY', 'How Walking Can Help Postpartum Recovery', 'MUTU System', 0),

(15, 21, 'Phase 2 · Reconnect', 'all', 'Cat-cow for the upper back', 'Mobility',
 'Feeding and carrying tighten the shoulders and mid-back. Slow cat-cow mobilises the thoracic spine and eases the stiffness that builds up from feeding positions, with a gentle pelvic floor release on every breath.',
 ARRAY['Come onto hands and knees, wrists under shoulders, knees under hips.','Breathe in and let the belly soften and the chest lift gently (cow).','Breathe out, round the upper back and lightly draw the lower belly in (cat).','Move slowly for 8–10 rounds. C-section: keep the range small and comfortable.'],
 4, 6, 'nBiZ12tC_nk', 'Cat/Cow-Thoracic Mobility Postpartum', 'Gaia Health', 0),

(22, 32, 'Phase 2 · Reconnect', 'all', 'Toe taps', 'Deep core',
 'The next step after heel slides. One leg at a time lowers to tap the floor while the deep abdominals keep the pelvis still. It trains the transversus abdominis to control load, a common early goal when abdominal muscles are separated.',
 ARRAY['Lie on your back with knees bent, then lift one leg to tabletop (knee over hip).','Breathe out, draw the lower belly in and lower the toes to tap the floor.','Breathe in as you lift back to tabletop, keeping the lower back still.','Alternate 6–8 taps each leg. If the belly domes or bulges, go back to heel slides.'],
 5, 5, '5gP5F05AUjs', 'Postpartum Exercises: Toe slides/Toe Taps', 'Molly Lawney', 0),

(22, 32, 'Phase 2 · Reconnect', 'all', 'Open-book chest rotation', 'Mobility',
 'A side-lying rotation that frees the mid-back and ribs after weeks of feeding and carrying. It improves posture and breathing mechanics, which feed directly into core and pelvic floor coordination.',
 ARRAY['Lie on your side, hips and knees bent, arms stretched in front of you.','Breathe in. Breathe out as you open the top arm back, following it with your eyes.','Keep the knees stacked. Only rotate as far as feels easy.','Return on the next breath. 6–8 rounds each side.'],
 5, 6, 'HZECaCFLvVw', 'Open Book Thoracic Mobility | Relieve Upper Back Tightness', 'WAVE Physical Therapy + Pilates', 0),

(24, 41, 'Phase 2 · Reconnect', 'all', 'Pillow squeeze (inner thigh + deep core)', 'Deep core',
 'Squeezing a pillow between the knees activates the inner thighs together with the deep core and pelvic floor, which share fascial and nerve connections. It is a low-load way to strengthen the pelvis''s support before bridges and squats in Phase 3.',
 ARRAY['Lie on your back, knees bent, a firm pillow between your knees.','Breathe out, lift the pelvic floor and gently draw the lower belly in.','Squeeze the pillow about 50% for 5 seconds, breathing normally.','Release fully and repeat 10 times.'],
 4, 7, 'F_GgaHIWwUY', 'Ball/Pillow Squeeze', 'ReCORE Fitness', 0),

(29, 41, 'Phase 2 · Reconnect', 'all', 'Side-lying clamshell', 'Hips & glutes',
 'Strengthens the gluteus medius and outer hip muscles that steady the pelvis when you walk, climb stairs and carry your baby. Stable hips also reduce the back and pelvic girdle pain common in the first months.',
 ARRAY['Lie on your side, hips bent about 45° and knees at 90°, heels together.','Breathe out, gently engage the lower belly and lift the top knee without rolling back.','Pause 2 seconds, then lower slowly.','10 lifts each side. Add a light resistance band when this feels easy.'],
 5, 8, 'awLcge0ukS8', 'Clamshell Variation - Birth Prep Series', 'Charlotte Pelvic Floor Physical Therapy', 0),

(33, 41, 'Phase 2 · Reconnect', 'all', 'Deep core marching', 'Deep core',
 'The progression after toe taps. Alternating leg lifts add a small, controlled load to the deep core while you keep the ribs and pelvis quiet. It prepares you for Phase 3 strength work.',
 ARRAY['Lie on your back, knees bent, feet flat. Find your pelvic floor lift and lower-belly draw.','Breathe out and lift one foot a few centimetres, keeping the pelvis still.','Place it down, then lift the other. Keep your breathing flowing.','10 slow marches each leg. Stop if you see doming along the midline of the belly.'],
 5, 5, 'yycafoiOKLY', 'Deep Core Marching in Hooklying', 'Dr. Chris Pieton | Pelvic Floor PT', 0),

(33, 41, 'Phase 2 · Reconnect', 'all', 'Back care & posture reset', 'Posture',
 'Hospital physiotherapists teach posture and back care for lifting, feeding and changing. Practising a neutral spine and shoulder blade squeeze now protects your back as you do more with your baby each week.',
 ARRAY['Sit tall with feet flat, supporting your arm or baby with a pillow.','Breathe out and gently draw your shoulder blades back and down.','Hold 5 seconds without lifting the shoulders or arching the back.','Repeat 8–10 times, then check posture each time you feed.'],
 4, 9, 'AFduC_jm5ag', 'Post-Natal Physiotherapy and Exercise Class: Back Care', 'Western Sydney Health', 0)
) AS v(day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
       video_youtube_id, video_title, video_channel, video_start_seconds)
WHERE NOT EXISTS (
  SELECT 1 FROM public.exercises e WHERE e.title = v.title AND e.phase = v.phase
);
