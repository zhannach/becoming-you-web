import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import ExerciseVideo from "@/components/ExerciseVideo";
import { supabase } from "@/integrations/supabase/client";

type Answers = Record<string, string | string[]>;

type Question =
  | { id: string; label: string; type: "text" | "number" | "date"; placeholder?: string; optional?: boolean }
  | { id: string; label: string; type: "choice" | "multi"; options: string[]; optional?: boolean };

type Step = { title: string; subtitle: string; questions: Question[] };

const steps: Step[] = [
  {
    title: "About you",
    subtitle: "Let's get to know you a little.",
    questions: [
      { id: "name", label: "Your name", type: "text", placeholder: "e.g. Anna" },
      { id: "age", label: "Your age", type: "number", placeholder: "e.g. 32" },
    ],
  },
  {
    title: "Your baby",
    subtitle: "This tells us exactly which day of recovery you're on.",
    questions: [
      { id: "birthDate", label: "When was your baby born?", type: "date" },
      { id: "babies", label: "How many babies?", type: "choice", options: ["One baby", "Twins", "Triplets or more"] },
      { id: "babyWeight", label: "Baby's birth weight (kg)", type: "number", placeholder: "e.g. 3.4" },
      { id: "pregnancyNumber", label: "Was this your first pregnancy?", type: "choice", options: ["Yes, my first", "My second", "Third or more"] },
    ],
  },
  {
    title: "Your birth",
    subtitle: "Every birth is different — your program will be too.",
    questions: [
      { id: "delivery", label: "Type of delivery", type: "choice", options: ["Vaginal (natural)", "Assisted (forceps / vacuum)", "Planned C-section", "Emergency C-section"] },
      { id: "tear", label: "Did you have a tear, stitches or episiotomy?", type: "choice", options: ["No", "Small tear", "Larger tear / episiotomy", "Not sure"] },
      { id: "clearance", label: "Has your doctor cleared you for exercise?", type: "choice", options: ["Not yet (under 6 weeks)", "Yes, cleared", "Haven't had a check-up"] },
    ],
  },
  {
    title: "Movement",
    subtitle: "How active were you before and during pregnancy?",
    questions: [
      { id: "activityBefore", label: "Before pregnancy", type: "choice", options: ["Very active (sport 3+ times a week)", "Moderately active", "Light (walks, yoga)", "Mostly inactive"] },
      { id: "activityDuring", label: "During pregnancy", type: "choice", options: ["Kept training regularly", "Gentle exercise / prenatal yoga", "Walking only", "Little or no exercise"] },
    ],
  },
  {
    title: "How your body feels",
    subtitle: "Choose anything you notice. This keeps your program safe.",
    questions: [
      {
        id: "symptoms",
        label: "Do you notice any of these?",
        type: "multi",
        optional: true,
        options: [
          "Bulging or 'doming' of the belly",
          "Leaking when coughing or sneezing",
          "Heaviness or pressure in the pelvis",
          "Lower back pain",
          "Pelvic or hip pain",
          "Neck / shoulder tension from feeding",
          "None of these",
        ],
      },
      { id: "feeding", label: "How are you feeding your baby?", type: "choice", options: ["Breastfeeding", "Formula", "Both"] },
    ],
  },
  {
    title: "Your goals",
    subtitle: "Small, steady steps. What fits your life right now?",
    questions: [
      { id: "time", label: "Time you have each day", type: "choice", options: ["5–10 minutes", "15–20 minutes", "30 minutes"] },
      {
        id: "goals",
        label: "What matters most to you?",
        type: "multi",
        options: ["Reconnect with my body", "Strengthen pelvic floor", "Flatten / heal my belly", "Relieve back pain", "Feel more energy", "Return to sport"],
      },
      { id: "sleep", label: "How is your sleep?", type: "choice", options: ["Very broken", "Some rest", "Fairly good"] },
    ],
  },
];

const textSchema = z.string().trim().min(1).max(60);

const validate = (q: Question, v: string | string[] | undefined): boolean => {
  if (q.optional) return true;
  if (q.type === "multi") return Array.isArray(v) && v.length > 0;
  if (typeof v !== "string" || !v) return false;
  if (q.type === "text") return textSchema.safeParse(v).success;
  if (q.id === "age") return Number(v) >= 14 && Number(v) <= 60;
  if (q.id === "babyWeight") return Number(v) > 0.3 && Number(v) < 7;
  if (q.type === "date") {
    const d = new Date(v);
    return !isNaN(d.getTime()) && d <= new Date();
  }
  return true;
};

const STORAGE_KEY = "back-to-you-profile";

const JourneyPage = () => {
  const saved = useMemo<Answers | null>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch {
      return null;
    }
  }, []);
  const [answers, setAnswers] = useState<Answers>(saved ?? {});
  const [step, setStep] = useState(saved ? steps.length : 0);

  const set = (id: string, v: string | string[]) => setAnswers((a) => ({ ...a, [id]: v }));
  const toggle = (id: string, opt: string) => {
    const cur = (answers[id] as string[]) || [];
    set(id, cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt]);
  };

  const finished = step >= steps.length;
  const current = steps[step];
  const canNext = current?.questions.every((q) => validate(q, answers[q.id]));

  const next = () => {
    if (step === steps.length - 1) localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    setStep((s) => s + 1);
    window.scrollTo({ top: 0 });
  };

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAnswers({});
    setStep(0);
  };

  return (
    <Layout>
      <section className="min-h-[80vh] bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 px-6 py-14 md:py-20">
        <div className="max-w-xl mx-auto">
          {!finished ? (
            <>
              <div className="flex gap-1.5 mb-10">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-terracotta-500" : "bg-foreground/10"}`} />
                ))}
              </div>
              <p className="text-xs tracking-widest text-muted-foreground mb-2">
                STEP {step + 1} OF {steps.length}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">{current.title}</h1>
              <p className="text-muted-foreground mb-10">{current.subtitle}</p>

              <div className="space-y-8">
                {current.questions.map((q) => (
                  <div key={q.id}>
                    <label className="block text-sm font-medium text-foreground mb-3">{q.label}</label>
                    {q.type === "choice" || q.type === "multi" ? (
                      <div className="grid gap-2">
                        {q.options.map((opt) => {
                          const sel = q.type === "multi" ? ((answers[q.id] as string[]) || []).includes(opt) : answers[q.id] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => (q.type === "multi" ? toggle(q.id, opt) : set(q.id, opt))}
                              className={`text-left px-5 py-3.5 rounded-2xl border transition-all ${
                                sel ? "border-terracotta-500 bg-terracotta-500/10 text-foreground" : "border-foreground/10 bg-background hover:border-terracotta-500/50"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <input
                        type={q.type}
                        value={(answers[q.id] as string) || ""}
                        placeholder={"placeholder" in q ? q.placeholder : undefined}
                        maxLength={60}
                        max={q.type === "date" ? new Date().toISOString().slice(0, 10) : undefined}
                        step={q.id === "babyWeight" ? "0.1" : undefined}
                        onChange={(e) => set(q.id, e.target.value)}
                        className="w-full px-5 py-3.5 rounded-2xl border border-foreground/10 bg-background focus:outline-none focus:border-terracotta-500"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-12">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className={`text-sm font-medium text-muted-foreground hover:text-foreground ${step === 0 ? "invisible" : ""}`}
                >
                  ← Back
                </button>
                <button
                  onClick={next}
                  disabled={!canNext}
                  className="bg-terracotta-500 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-terracotta-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {step === steps.length - 1 ? "See my plan" : "Continue"}
                </button>
              </div>
            </>
          ) : (
            <Results answers={answers} onRestart={restart} />
          )}
        </div>
      </section>
    </Layout>
  );
};

const Results = ({ answers, onRestart }: { answers: Answers; onRestart: () => void }) => {
  const days = Math.max(0, Math.floor((Date.now() - new Date(answers.birthDate as string).getTime()) / 86400000));
  const week = Math.floor(days / 7) + 1;
  const csection = String(answers.delivery || "").includes("C-section");
  const symptoms = ((answers.symptoms as string[]) || []).filter((s) => s !== "None of these");
  const early = days < 42;

  const phase = days < 14 ? "Phase 1 · Rest & Breathe" : days < 42 ? "Phase 2 · Reconnect" : days < 84 ? "Phase 3 · Rebuild" : "Phase 4 · Strengthen";

  return (
    <div className="animate-fade-in">
      <p className="text-xs tracking-widest text-muted-foreground mb-2">YOUR RECOVERY PROFILE</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">Welcome, {answers.name as string}</h1>
      <p className="text-muted-foreground mb-10">Your program is ready. We'll go one gentle day at a time.</p>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="rounded-3xl bg-terracotta-500 text-white p-6">
          <p className="text-sm opacity-80">Today is</p>
          <p className="text-4xl font-bold">Day {days}</p>
          <p className="text-sm opacity-80">postpartum · week {week}</p>
        </div>
        <div className="rounded-3xl bg-background border border-foreground/10 p-6">
          <p className="text-sm text-muted-foreground">You're in</p>
          <p className="text-lg font-semibold text-foreground leading-tight mt-1">{phase}</p>
        </div>
      </div>

      <TodayRoutine day={days} csection={csection} />

      <div className="rounded-3xl bg-background border border-foreground/10 p-6 mb-4">
        <h2 className="font-semibold text-foreground mb-2">Tailored for you</h2>
        <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
          {csection && <li>C-section care: no crunches or lifting; we'll add gentle scar-area mobility after week 6.</li>}
          {!csection && <li>Pelvic floor focus: gentle lifts and relaxation to support healing tissues.</li>}
          {early && <li>Under 6 weeks: only breathing and very gentle activation until your check-up.</li>}
          {symptoms.some((s) => s.includes("doming")) && <li>Belly separation: core exercises chosen to avoid pressure on the midline.</li>}
          {symptoms.some((s) => s.includes("Leaking") || s.includes("Heaviness")) && <li>Pelvic symptoms: extra pelvic floor work. A pelvic health physio is recommended.</li>}
          <li>Daily sessions of {answers.time as string}.</li>
        </ul>
      </div>

      <p className="text-xs text-muted-foreground mb-8">This program does not replace medical advice. Stop and consult your doctor if you feel pain or bleeding increases.</p>

      <div className="flex justify-between items-center">
        <button onClick={onRestart} className="text-sm text-muted-foreground hover:text-foreground">Retake questionnaire</button>
        <Link to="/" className="bg-terracotta-500 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-terracotta-600">Back to home</Link>
      </div>
    </div>
  );
};

const TodayRoutine = ({ day, csection }: { day: number; csection: boolean }) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["exercises", day, csection],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("exercises")
        .select("*")
        .lte("day_from", day)
        .gte("day_to", day)
        .in("delivery", csection ? ["all", "csection"] : ["all", "vaginal"])
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="rounded-3xl bg-background border border-foreground/10 p-6 mb-4">
      <h2 className="font-semibold text-foreground mb-4">Today's practice · Day {day}</h2>
      {isLoading && <p className="text-sm text-muted-foreground">Loading your routine…</p>}
      {isError && <p role="alert" className="text-sm text-destructive">Your routine couldn't load. Please try again shortly.</p>}
      {data?.length === 0 && <p className="text-sm text-muted-foreground">No exercises for this day yet.</p>}
      <div className="space-y-5">
        {data?.map((ex) => (
          <div key={ex.id} className="border-t border-foreground/10 pt-4 first:border-0 first:pt-0">
            <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-1">
              <h3 className="font-medium text-foreground">{ex.title}</h3>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{ex.duration_minutes} min · {ex.focus}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1 mb-2">{ex.description}</p>
            <ol className="text-sm text-muted-foreground list-decimal pl-5 space-y-1">
              {ex.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
            <ExerciseVideo
              exerciseTitle={ex.title}
              videoId={ex.video_youtube_id}
              videoTitle={ex.video_title}
              channel={ex.video_channel}
              startSeconds={ex.video_start_seconds}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default JourneyPage;
