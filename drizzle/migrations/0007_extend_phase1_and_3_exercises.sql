-- Phase 1 · Rest & Breathe (days 0–14) and Phase 3 · Rebuild (days 42–83) had only
-- 2–3 exercises each, with no progression. This adds early-recovery items to Phase 1
-- (including perineal care under delivery = 'vaginal' and C-section care under
-- 'csection') and a progressive strength sequence to Phase 3.
--
-- Evidence base (from standard NHS / hospital physiotherapy leaflets and guidance;
-- not re-checked against primary sources when written):
--   * Circulation exercises, log-rolling out of bed, early gentle pelvic floor work
--     (from day 1–2 if comfortable), breathing and posture: NHS and hospital postnatal
--     physiotherapy leaflets; ACOG Committee Opinion 804 (2020).
--   * Perineal care after episiotomy/tears: cold therapy, supported toileting, gentle
--     pelvic floor squeezes, scar massage only after healing: RCOG / NHS patient guidance.
--     Third- and fourth-degree tears need clinician follow-up, not this routine.
--   * Return to loading after the 6-week check (squat, hinge, carry, anti-rotation):
--     Cochrane PFMT review (Woodley et al. 2020); UK CMO 2019 guidelines; CSP/POGP practice.
-- Videos were checked to exist on YouTube (oEmbed); presenter credentials were not verified.
-- Start offsets are 0. Safe to re-run: rows are inserted only when the title is not
-- already in the phase.

-- 1. Hand Phase 3 staples over to progressions.
UPDATE public.exercises SET day_to = 55 WHERE title = 'Glute bridge' AND day_from = 42 AND day_to = 83;

-- 2. Phase 1 additions.
INSERT INTO public.exercises
  (day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
   video_youtube_id, video_title, video_channel, video_start_seconds)
SELECT v.* FROM (VALUES
(0, 14, 'Phase 1 · Rest & Breathe', 'all', 'Ankle pumps', 'Circulation',
 'Moving the ankles keeps blood flowing in the legs while you rest more than usual. This lowers the risk of clots and eases swelling, and it is one of the first things hospital physiotherapists teach after birth.',
 ARRAY['Lie back or sit with your legs supported.','Pull your toes up towards you, then point them away.','Repeat 10 times, then circle each ankle 5 times each way.','Do this a few times a day, especially after long periods in bed or a chair.'],
 2, 10, '1NA0N8F0Nds', 'Exercise 1 Ankle pumps', 'NHS Golden Jubilee', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'all', 'Log roll out of bed', 'Safe movement',
 'Sitting straight up uses the abdominal wall and pushes down on the pelvic floor. Rolling to your side first protects healing tissue, including a C-section wound or stitches, and is advised for the first weeks after birth.',
 ARRAY['Bend your knees and breathe out as you gently draw the lower belly in.','Roll onto your side, keeping shoulders and hips moving together.','Let your legs drop off the bed as you push up through your arms.','Reverse the steps to lie down.'],
 2, 11, 'Um9e9YmuU4g', 'Getting in and out of bed after birth | Recovery after caesarean birth | Mater Mothers', 'Mater', 0),

(0, 7, 'Phase 1 · Rest & Breathe', 'all', 'First pelvic floor squeezes', 'Pelvic floor',
 'Gentle pelvic floor contractions can start in the first days if they are comfortable. They improve blood flow to tender tissue and begin the retraining that lowers the risk of later bladder leaks.',
 ARRAY['Lie on your side or back with knees bent.','Breathe in and let the pelvic floor soften.','Breathe out and gently lift as if stopping wind and urine, about 20–30% effort.','Hold 2–3 seconds, release fully, repeat 5 times. Make it smaller if it hurts.'],
 3, 12, 'JFJtUtKQCuM', 'How to do pelvic floor exercises | NHS', 'NHS', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'all', 'Feeding posture and positions', 'Posture',
 'Hours of feeding and holding strain the neck, shoulders and back. Supported, neutral positions prevent the aches that build in the first weeks.',
 ARRAY['Sit back with your back supported and feet flat or on a stool.','Bring the baby to you with pillows, not you to the baby.','Keep ears over shoulders and let the shoulders drop.','Change sides and positions regularly, and stretch your neck gently afterwards.'],
 3, 13, 'r1W_977gscs', 'Ergonomic Breastfeeding Positions to Avoid Back & Shoulder Pain', 'Chrysa Vafeiadi Physiotherapy', 0),

(8, 14, 'Phase 1 · Rest & Breathe', 'all', 'Pelvic floor release (reverse Kegel)', 'Pelvic floor',
 'A pelvic floor that can relax is as important as one that can lift. Practising release eases guarding and tightness and helps the muscles work through their full range.',
 ARRAY['Lie with knees bent and breathe in slowly into the lower ribs.','Let the pelvic floor soften and drop, like letting go of a held breath.','Breathe out and let the muscles return on their own.','Repeat 5–8 breaths. Never bear down.'],
 3, 14, '_Kw9Lk4-xb8', 'Reverse kegels: How to Relax Your Pelvic Floor', 'Susan Winograd PT - Pelvicore', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'csection', 'Splint your cough with a pillow', 'C-section care',
 'Holding a pillow firmly over your wound while you cough, sneeze or laugh supports the tissue and makes each one much less painful.',
 ARRAY['Hold a firm pillow or folded towel across your lower belly.','Press gently as you cough, sneeze or laugh.','Breathe out before you cough, not after a held breath.','Keep a pillow close to the places where you sit and sleep.'],
 2, 15, 'D4X8N6ZyS6I', 'How to Cough After a C-section to Avoid pulling on your Scar? - Post Natal tips', 'MyFrenchPhysio', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'csection', 'Getting out of bed after a C-section', 'C-section care',
 'A hospital physiotherapy method for getting up that protects the wound and keeps pressure off your abdominal muscles.',
 ARRAY['Bend your knees and hold a pillow over the wound.','Roll to one side, using your arm to help.','Lower your legs off the bed as you push up on your elbow, then hand.','Stand tall, breathe out and pause before walking.'],
 2, 16, 'N64DnnrgaPs', 'Postpartum PT Getting Out of Bed After C Section', 'Blank Children''s Hospital', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'vaginal', 'Perineal care and cold therapy', 'Perineal healing',
 'After an episiotomy or tear, cold on the area in the first days reduces swelling and soreness. Gentle cleaning and rest positions help the stitches heal. Report fever, bad smell, worsening pain or a wound that opens.',
 ARRAY['Use a cold pack or chilled pad for about 10 minutes, with a cloth layer.','Rinse with warm water after using the toilet and pat dry.','Rest on your side as often as you can.','Contact your midwife or doctor about fever, odour, discharge or increasing pain.'],
 5, 17, '5RHKjzskbFU', 'Postpartum Perineum care', 'MassGeneralHospital', 0),

(0, 14, 'Phase 1 · Rest & Breathe', 'vaginal', 'Gentle bowel movements with stitches', 'Perineal healing',
 'Straining can hurt stitches and stress the pelvic floor. Supporting the area and sitting in a relaxed position makes the first bowel movements easier.',
 ARRAY['Rest your feet on a small stool and let your knees fall apart.','Hold a clean pad firmly against the stitches for support.','Breathe slowly and let your belly relax. Do not push hard or hold your breath.','Drink water and eat fibre; ask your midwife about a stool softener.'],
 3, 18, 'sbuCzQNA2E4', 'Tips For Pooping Postpartum #pregnancy #postpartum #pelvicfloor', 'Dr. Chris Pieton || Pelvic Floor PT', 0),

(1, 14, 'Phase 1 · Rest & Breathe', 'vaginal', 'Gentle pelvic floor squeezes for stitches', 'Perineal healing',
 'Small, gentle contractions increase blood flow to the healing area and begin to rebuild support after an episiotomy or tear. Smaller and more frequent is better than strong.',
 ARRAY['Lie on your side with knees bent.','Breathe out and lift very gently, about 20% effort.','Hold 2 seconds and release fully.','Repeat 5 times, a few times a day. Stop if it increases pain.'],
 3, 19, 'ajNPci2t7VY', 'Episiotomy Recovery Exercises | Regain Strength at Impact Physio & Sport Clinic', 'Impact Physio', 0),

(42, 83, 'Phase 3 · Rebuild', 'vaginal', 'Perineal scar massage', 'Perineal healing',
 'Once the area has healed and you have been cleared at your check, gentle massage can reduce tightness and sensitivity in the scar. Stop if it hurts and ask a pelvic health physiotherapist for help.',
 ARRAY['Wash your hands and sit back in a comfortable, supported position.','Use a little lubricant and gently press the scar with a clean thumb.','Make small circles and stretch downwards, only to a mild stretch.','2–3 minutes, a few times a week. Breathe and relax the pelvic floor throughout.'],
 4, 4, '2seMfRZBBOU', '4 Minute Scar Tissue Massage for Perineal & Vaginal Scars / Tears from Childbirth', 'Dr. Chris Pieton || Pelvic Floor PT', 0),

-- 3. Phase 3 progressions (start after your postnatal check).
(42, 62, 'Phase 3 · Rebuild', 'all', 'Wall push-up', 'Upper body',
 'A low-load upper-body exercise that builds the arm and shoulder strength needed for lifting and carrying your baby without straining the core.',
 ARRAY['Stand an arm''s length from a wall with hands at shoulder height.','Breathe in and bend the elbows to bring the chest towards the wall.','Breathe out and press back, keeping the ribs and belly relaxed.','10 reps. Stop if the belly domes.'],
 4, 5, 'iqC-V7tiE_U', 'Wall push up: Postpartum week 1-3 exercises for core', 'Carrie Pagliano PT', 0),

(42, 62, 'Phase 3 · Rebuild', 'all', 'Sit-to-stand with breath', 'Strength',
 'The squat pattern you use all day, picking up and putting down your baby. Breathing out on the effort protects the pelvic floor.',
 ARRAY['Sit at the edge of a chair, feet hip-width apart.','Breathe in, then breathe out as you lift the pelvic floor and stand.','Breathe in as you reach back and lower with control.','10 reps. Stop if you feel heaviness or leaking.'],
 4, 6, 'tpe0mUD2rZs', 'Exhale and Stand: A Pelvic Floor-Friendly Sit-to-Stand & Squat', 'Amplify Physio, LLC', 0),

(42, 55, 'Phase 3 · Rebuild', 'all', 'Dead bug (level 1)', 'Deep core',
 'Slow, alternating limb movement trains the deep core to hold the trunk steady against load. It is a standard progression after toe taps and marching.',
 ARRAY['Lie on your back with knees bent and ribs relaxed.','Breathe out, draw the lower belly in and lower one foot to the floor.','Return it and repeat on the other side.','8 slow reps each side. Return to marching if the belly domes.'],
 5, 7, 'nQZUcUIjo_g', 'Postpartum Rehab: Dead Bug Progression 1', 'Gaia Health', 0),

(56, 83, 'Phase 3 · Rebuild', 'all', 'Dead bug (level 2)', 'Deep core',
 'Adds arm movement to the dead bug for more demand on the deep core while the trunk stays still.',
 ARRAY['Lie on your back in tabletop with both arms up.','Breathe out and lower the opposite arm and leg together.','Return to the start and switch sides.','8 reps each side, ribs down, no belly doming.'],
 5, 7, 'ZHVNv1t8HyI', 'Postpartum Rehab: Dead Bug Progression 2', 'Gaia Health', 0),

(49, 83, 'Phase 3 · Rebuild', 'all', 'Hip hinge', 'Strength',
 'The safe way to bend forward and pick things up. It loads the glutes and hamstrings instead of the back, and it is the basis of lifting your baby, car seat and shopping.',
 ARRAY['Stand with feet hip-width, soft knees and a long spine.','Breathe in, then breathe out as you push the hips back, hands sliding down the thighs.','Lift the pelvic floor as you stand tall by driving the hips forward.','10 reps. Add a light weight when this feels easy.'],
 4, 8, 'n2ycoxhiYDI', 'Hip Hinge | Core & Pelvic Floor Exercise for Pregnancy, Postpartum Recovery & Low Back Pain', 'Holistic Pelvic Health with Dr. Jasmine', 0),

(56, 83, 'Phase 3 · Rebuild', 'all', 'Single-leg glute bridge', 'Strength',
 'Progresses the two-leg bridge by loading each side of the pelvis separately. It builds glute strength and pelvic control.',
 ARRAY['Lie with knees bent, feet flat, and lift into a bridge.','Breathe out and lift one foot a few centimetres, keeping the pelvis level.','Lower the foot and switch sides.','6–8 lifts each side.'],
 5, 9, 'nj95Y2zO1YU', 'Postnatal Exercises: Single Leg Glute Bridge', 'MJ Fit Denver', 0),

(63, 83, 'Phase 3 · Rebuild', 'all', 'Wall plank', 'Deep core',
 'A gentle plank against a wall to build whole-trunk strength without loading the front of the belly like a floor plank.',
 ARRAY['Place your forearms on a wall, body in one line at a slight angle.','Breathe out, draw the lower belly in and keep the ribs down.','Hold 15–20 seconds, breathing normally.','Repeat 3 times. Step closer to the wall if the belly domes.'],
 4, 10, '85j7ITfQvh4', 'Diastasis recti exercises - Wall plank - Core Fitness for Moms', 'Core Fitness for Moms', 0),

(63, 83, 'Phase 3 · Rebuild', 'all', 'Pallof press', 'Deep core',
 'Anti-rotation work: the core stays still while a band tries to turn you. It trains the trunk to resist load, as it must when you carry on one side.',
 ARRAY['Anchor a light band at chest height and stand side-on to it.','Breathe out, lift the pelvic floor and press the hands straight out.','Hold 2 seconds without twisting, then bring the hands back.','8 reps each side.'],
 4, 11, '8oJcghhzpek', 'Pallof Press Progression 1-Postpartum Rehab', 'Gaia Health', 0),

(70, 83, 'Phase 3 · Rebuild', 'all', 'Farmer carry', 'Strength',
 'Carrying weight with a steady trunk, like a car seat or shopping. It is the functional goal of the whole phase.',
 ARRAY['Hold a light weight in each hand, standing tall.','Breathe out, lift the pelvic floor and walk slowly for 20 steps.','Keep ribs stacked over the hips and avoid leaning.','Rest, then repeat 2–3 times. Add weight gradually.'],
 3, 12, 'vxqLd4qTRI0', 'Farmer Carries - Functional exercise for Core Stability', 'Empowered Physical Therapy Pelvic Floor Specialist', 0)
) AS v(day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
       video_youtube_id, video_title, video_channel, video_start_seconds)
WHERE NOT EXISTS (
  SELECT 1 FROM public.exercises e WHERE e.title = v.title AND e.phase = v.phase
);
