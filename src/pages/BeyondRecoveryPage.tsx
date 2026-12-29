import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ExerciseVideo from "@/components/ExerciseVideo";
import { useWorkoutDays } from "@/hooks/useWorkoutDays";
import { supabase } from "@/integrations/supabase/client";

type Workout = {
  id: string;
  workout_type: string;
  section: string;
  title: string;
  primary_muscles: string[];
  secondary_muscles: string[];
  dose: string;
  steps: string[];
  video_youtube_id: string | null;
  video_title: string | null;
  video_channel: string | null;
  video_start_seconds: number;
};

const days = [
  { key: "upper", name: "Upper body" },
  { key: "lower", name: "Lower body" },
  { key: "cardio", name: "Cardio" },
  { key: "mix", name: "Full body mix" },
];
const sections = [
  { key: "warmup", name: "1. Warm-up" },
  { key: "main", name: "2. Main workout" },
  { key: "finisher", name: "3. Core finisher" },
  { key: "cooldown", name: "4. Cool-down" },
];

const today = () => new Date().toISOString().slice(0, 10);

const BeyondRecoveryPage = () => {
  const { signedIn, checking, days: movedDays, toggleDay } = useWorkoutDays();
  const [open, setOpen] = useState(days[0].key);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("workouts")
      .select("*")
      .order("sort_order")
      .then(({ data }) => {
        setWorkouts((data as Workout[]) || []);
        setLoading(false);
      });
  }, []);

  const todayStr = today();
  const doneToday = movedDays.includes(todayStr);
  const weekAgo = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
  const thisWeek = movedDays.filter((d) => d >= weekAgo).length;

  const current = workouts.filter((w) => w.workout_type === open);

  return (
    <Layout>
      <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Beyond recovery</p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">Not bouncing back. Moving forward.</h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
            Finished the first weeks of recovery? Keep moving with short sessions by muscle group, and track your days — no guilt if you skip.
          </p>

          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-12 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-3xl font-bold text-foreground">{thisWeek} {thisWeek === 1 ? "day" : "days"} moved this week</p>
                <p className="text-muted-foreground">{doneToday ? "Lovely — today is logged." : "Even 5 minutes counts."}</p>
              </div>
              <button
                onClick={() => toggleDay(todayStr)}
                className={`rounded-full px-6 py-3 font-medium ${doneToday ? "bg-cream-100 text-foreground" : "bg-terracotta-500 text-white"}`}
              >
                {doneToday ? "Undo today" : "I moved today"}
              </button>
            </div>
            {!checking && !signedIn && (
              <p className="text-xs text-muted-foreground">
                <Link to="/login" state={{ from: "/beyond-recovery" }} className="font-medium text-terracotta-500 hover:underline">
                  Sign in
                </Link>{" "}
                to sync your movement days across devices — anything you log now will sync automatically.
              </p>
            )}
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-4">Choose today's workout</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {days.map((g) => (
              <button
                key={g.key}
                onClick={() => setOpen(g.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${open === g.key ? "bg-terracotta-500 text-white" : "bg-white text-foreground"}`}
              >
                {g.name}
              </button>
            ))}
          </div>
          {loading && <p className="text-muted-foreground">Loading workout…</p>}
          {sections.map((s) => {
            const items = current.filter((w) => w.section === s.key);
            if (!items.length) return null;
            return (
              <div key={s.key} className="mb-10">
                <h3 className="text-xl font-semibold text-foreground mb-4">{s.name}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {items.map((w) => (
                    <article key={w.id} className="bg-white rounded-xl p-5 shadow-sm">
                      <div className="flex justify-between gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{w.title}</h4>
                        <span className="text-sm text-terracotta-500 whitespace-nowrap">{w.dose}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {w.primary_muscles.map((m) => (
                          <span key={m} className="text-xs rounded-full px-2 py-0.5 bg-terracotta-500/15 text-foreground">
                            {m}
                          </span>
                        ))}
                        {w.secondary_muscles.map((m) => (
                          <span key={m} className="text-xs rounded-full px-2 py-0.5 bg-cream-100 text-muted-foreground">
                            {m}
                          </span>
                        ))}
                      </div>
                      <ol className="list-decimal pl-5 text-sm text-muted-foreground space-y-1">
                        {w.steps.map((st) => (
                          <li key={st}>{st}</li>
                        ))}
                      </ol>
                      <ExerciseVideo
                        exerciseTitle={w.title}
                        videoId={w.video_youtube_id}
                        videoTitle={w.video_title}
                        channel={w.video_channel}
                        startSeconds={w.video_start_seconds}
                      />
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="text-xs text-muted-foreground">Dark tags = main muscles worked, light tags = supporting muscles.</p>

          <div className="mt-12 bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-foreground mb-2">Ready for running or jumping?</h3>
            <p className="text-muted-foreground">
              Usually not before 12 weeks. First check: no leaking, no heaviness, no pain, and you can walk 30 minutes and hop gently on one leg comfortably. If unsure, ask a pelvic health physio.
            </p>
            <Link to="/guides" className="inline-block mt-3 text-terracotta-500 font-medium hover:underline">
              Read the guides →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BeyondRecoveryPage;
