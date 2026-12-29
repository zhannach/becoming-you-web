-- Seed Beyond Recovery workouts (26 exercises across upper, lower, cardio, and full-body mix).
-- Safe to re-run: inserts only when the workouts table is empty.

INSERT INTO public.workouts (workout_type, section, title, primary_muscles, secondary_muscles, dose, steps, sort_order)
SELECT * FROM (VALUES
('upper','warmup','Arm circles & shoulder rolls','{Shoulders}'::text[],'{"Upper back"}'::text[],'60 seconds','{"Stand tall, arms out to the sides","Small circles forward 30 s, then backward 30 s","Finish with 10 slow shoulder rolls"}'::text[],1),
('upper','warmup','Cat-cow','{Spine}','{"Core","Upper back"}','8 slow rounds','{"On hands and knees","Inhale: drop belly, lift chest","Exhale: round back, tuck chin"}',2),
('upper','main','Push-ups (knees or full)','{Chest,Triceps}','{Shoulders,Core}','3 × 8–12','{"Hands just wider than shoulders","Body in one straight line","Lower chest to floor, exhale as you push up"}',3),
('upper','main','Dumbbell bent-over row','{"Upper back",Lats}','{Biceps,"Rear shoulders"}','3 × 10–12','{"Hinge at hips, flat back","Pull weights to lower ribs","Squeeze shoulder blades, lower slowly"}',4),
('upper','main','Overhead shoulder press','{Shoulders}','{Triceps,Core}','3 × 10','{"Weights at shoulder height","Brace core, ribs down","Press up, lower with control"}',5),
('upper','finisher','1-minute forearm plank','{"Deep core","Abs"}','{Shoulders,Glutes}','1 minute','{"Elbows under shoulders","Squeeze glutes, keep hips level","Breathe steadily; drop to knees if needed"}',6),
('upper','cooldown','Chest & shoulder stretch','{Chest,Shoulders}','{}','30 s each side','{"Arm on a doorframe at shoulder height","Turn body gently away","Breathe slowly"}',7),
('lower','warmup','Bodyweight squats & hip circles','{Hips,Quads}','{Glutes}','90 seconds','{"10 slow hip circles each way","10 easy squats to a comfortable depth"}',1),
('lower','warmup','Glute bridge activation','{Glutes}','{Hamstrings}','15 reps','{"Lie on back, knees bent","Exhale, lift hips","Pause at top, lower slowly"}',2),
('lower','main','Goblet squat','{Quads,Glutes}','{Core,Adductors}','3 × 10–12','{"Hold a weight at chest","Sit hips back and down","Knees follow toes, drive up through heels"}',3),
('lower','main','Romanian deadlift','{Hamstrings,Glutes}','{"Lower back"}','3 × 10','{"Soft knees, weights in front of thighs","Push hips back, flat back","Stand by squeezing glutes"}',4),
('lower','main','Reverse lunge','{Glutes,Quads}','{Calves,Core}','3 × 8 each leg','{"Step one leg back","Lower both knees to 90°","Push through front heel to return"}',5),
('lower','finisher','Dead bug','{"Deep core"}','{"Hip flexors"}','1 minute','{"On back, arms up, knees over hips","Lower opposite arm and leg slowly","Keep low back gently on the floor"}',6),
('lower','cooldown','Hamstring & quad stretch','{Hamstrings,Quads}','{}','30 s each','{"Seated forward fold for hamstrings","Standing heel-to-glute for quads","Breathe slowly"}',7),
('cardio','warmup','Marching & arm swings','{"Full body"}','{}','2 minutes','{"March in place, lift knees","Swing arms across body","Gradually speed up"}',1),
('cardio','main','Jumping jacks (or step jacks)','{"Full body",Calves}','{Shoulders}','4 × 40 s on / 20 s rest','{"Jump or step feet out while arms rise","Land softly","Keep a steady rhythm"}',2),
('cardio','main','Mountain climbers','{Core,Shoulders}','{"Hip flexors",Quads}','4 × 30 s','{"High plank position","Drive knees to chest one at a time","Keep hips low"}',3),
('cardio','main','Skater steps','{Glutes,Quads}','{Calves,Core}','4 × 40 s','{"Step or hop sideways","Land on one leg, other sweeps behind","Stay low and controlled"}',4),
('cardio','finisher','Side plank hold','{Obliques}','{Shoulders,Glutes}','30 s each side','{"Elbow under shoulder","Lift hips into a straight line","Knees down for an easier version"}',5),
('cardio','cooldown','Slow walk & deep breathing','{"Full body"}','{}','3 minutes','{"Walk slowly in place","Inhale 4 counts, exhale 6 counts"}',6),
('mix','warmup','Inchworm walkout','{Hamstrings,Shoulders}','{Core}','6 reps','{"Fold forward, hands to floor","Walk hands out to plank","Walk back and stand up"}',1),
('mix','main','Squat to overhead press','{Quads,Glutes,Shoulders}','{Core,Triceps}','3 × 10','{"Weights at shoulders","Squat down","Stand and press overhead in one move"}',2),
('mix','main','Bird dog','{Core,Glutes}','{"Lower back",Shoulders}','3 × 8 each side','{"On hands and knees","Reach opposite arm and leg long","Keep hips level, return slowly"}',3),
('mix','main','Dumbbell deadlift to row','{Hamstrings,"Upper back"}','{Glutes,Biceps}','3 × 10','{"Hinge down with weights","Row at the bottom","Stand tall with glutes"}',4),
('mix','finisher','1-minute plank challenge','{"Deep core",Abs}','{Shoulders,Glutes}','1 minute','{"High or forearm plank","Long line from head to heels","Breathe — don''t hold your breath"}',5),
('mix','cooldown','Child''s pose & spinal twist','{"Lower back",Hips}','{Shoulders}','2 minutes','{"Child''s pose 60 s","Lying twist 30 s each side"}',6)
) AS v(workout_type, section, title, primary_muscles, secondary_muscles, dose, steps, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.workouts);
