-- Seed postpartum recovery exercises across Phases 1–4 (days 0–365).
-- Includes all 38 exercises migrated from drizzle/migrations (0005, 0007, 0008)
-- plus the 4 foundational staple exercises referenced by the progression windows
-- (Heel slides, Pelvic tilts, Glute bridge, Side plank on knees).
-- Safe to re-run: rows are inserted only when (title, phase) is not already present.

INSERT INTO public.exercises
  (day_from, day_to, phase, delivery, title, focus, description, steps, duration_minutes, sort_order,
   video_youtube_id, video_title, video_channel, video_start_seconds)
SELECT v.* FROM (VALUES
-- ============================================================================
-- Phase 1 · Rest & Breathe (days 0–14)
-- ============================================================================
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

-- ============================================================================
-- Phase 2 · Reconnect (days 15–41)
-- ============================================================================
(15, 21, 'Phase 2 · Reconnect', 'all', 'Pelvic tilts', 'Pelvic mobility',
 'Gentle rocking of the pelvis wakes up the deep lower abdominals and eases lower-back stiffness after birth.',
 ARRAY['Lie on your back with knees bent and feet flat on the floor.','Breathe in and let your lower back rest in its natural curve.','Breathe out, gently lift the pelvic floor and flatten your lower back towards the floor.','Hold 3 seconds, release slowly and repeat 8–10 times.'],
 4, 2, NULL, NULL, NULL, 0),

(15, 23, 'Phase 2 · Reconnect', 'all', 'Heel slides', 'Deep core',
 'A low-load deep-core exercise that trains the transversus abdominis to steady your pelvis as one leg moves.',
 ARRAY['Lie on your back with knees bent and feet flat.','Breathe out, gently draw the lower belly in and slide one heel along the floor until the leg is nearly straight.','Breathe in as you slide the heel back, keeping the pelvis still.','Alternate 6–8 slides each side. Stop if your belly domes.'],
 5, 3, NULL, NULL, NULL, 0),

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
 4, 9, 'AFduC_jm5ag', 'Post-Natal Physiotherapy and Exercise Class: Back Care', 'Western Sydney Health', 0),

-- ============================================================================
-- Phase 3 · Rebuild (days 42–83)
-- ============================================================================
(42, 55, 'Phase 3 · Rebuild', 'all', 'Glute bridge', 'Strength',
 'Builds glute and posterior-chain strength to support the pelvis and lower back after your postnatal check, preparing you for single-leg bridges.',
 ARRAY['Lie on your back with knees bent, feet hip-width apart and flat on the floor.','Breathe in, then breathe out as you lift the pelvic floor and press through your heels to raise your hips.','Pause 2 seconds at the top with ribs relaxed, avoiding overarching your back.','Lower slowly with control. 10–12 reps.'],
 4, 2, NULL, NULL, NULL, 0),

(42, 83, 'Phase 3 · Rebuild', 'vaginal', 'Perineal scar massage', 'Perineal healing',
 'Once the area has healed and you have been cleared at your check, gentle massage can reduce tightness and sensitivity in the scar. Stop if it hurts and ask a pelvic health physiotherapist for help.',
 ARRAY['Wash your hands and sit back in a comfortable, supported position.','Use a little lubricant and gently press the scar with a clean thumb.','Make small circles and stretch downwards, only to a mild stretch.','2–3 minutes, a few times a week. Breathe and relax the pelvic floor throughout.'],
 4, 4, '2seMfRZBBOU', '4 Minute Scar Tissue Massage for Perineal & Vaginal Scars / Tears from Childbirth', 'Dr. Chris Pieton || Pelvic Floor PT', 0),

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
 3, 12, 'vxqLd4qTRI0', 'Farmer Carries - Functional exercise for Core Stability', 'Empowered Physical Therapy Pelvic Floor Specialist', 0),

-- ============================================================================
-- Phase 4 · Strengthen (days 84–365)
-- ============================================================================
(84, 125, 'Phase 4 · Strengthen', 'all', 'Side plank on knees', 'Deep core',
 'Builds oblique and lateral hip stability with reduced lever load before progressing to a full straight-leg side plank.',
 ARRAY['Lie on your side with forearm under your shoulder and knees bent to 90°.','Breathe out, gently lift the pelvic floor and raise your hips so shoulders, hips and knees form a straight line.','Hold 15–20 seconds while breathing steadily.','Repeat 2–3 times each side.'],
 4, 2, NULL, NULL, NULL, 0),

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
