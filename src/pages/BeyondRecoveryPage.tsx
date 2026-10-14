import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const groups = [
  { name: "Deep Core & Linea Alba", items: ["Bird dog with slow exhale", "Modified side plank on knees", "Heel slides with core breath", "Dead bug (legs only)"] },
  { name: "Pelvic Floor & Base", items: ["Long hold lifts (5–10 s) with full release", "Quick flicks", "Squat with exhale-and-lift", "Pelvic floor relaxation breath"] },
  { name: "Posture & Nursing Neck", items: ["Doorway chest opener", "Thread the needle rotation", "Wall angels", "Chin tucks"] },
  { name: "Glutes & Pelvic Stability", items: ["Glute bridge", "Clamshells", "Side-lying leg lifts", "Sit-to-stand from a chair"] },
  { name: "Gentle Energy Boosters", items: ["Box breathing (4-4-4-4)", "Cat-cow", "Slow walk with breath counting", "Legs up the wall"] },
];

const KEY = "becoming-you-tracker";
const today = () => new Date().toISOString().slice(0, 10);

const BeyondRecoveryPage = () => {
  const [days, setDays] = useState<string[]>([]);
  const [open, setOpen] = useState(groups[0].name);

  useEffect(() => {
    try { setDays(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setDays([]); }
  }, []);

  const doneToday = days.includes(today());
  const weekAgo = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
  const thisWeek = days.filter((d) => d >= weekAgo).length;

  const toggle = () => {
    const next = doneToday ? days.filter((d) => d !== today()) : [...days, today()];
    setDays(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const current = groups.find((g) => g.name === open)!;

  return (
    <Layout>
      <section className="bg-gradient-to-b from-coral-500/20 via-cream-100 to-cream-50 py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-terracotta-500 mb-3">Beyond recovery</p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-4">Not bouncing back. Moving forward.</h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl">
            Finished the first weeks of recovery? Keep moving with short sessions by muscle group, and track your days — no guilt if you skip.
          </p>

          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-bold text-foreground">{thisWeek} {thisWeek === 1 ? "day" : "days"} moved this week</p>
              <p className="text-muted-foreground">{doneToday ? "Lovely — today is logged." : "Even 5 minutes counts."}</p>
            </div>
            <button onClick={toggle} className={`rounded-full px-6 py-3 font-medium ${doneToday ? "bg-cream-100 text-foreground" : "bg-terracotta-500 text-white"}`}>
              {doneToday ? "Undo today" : "I moved today"}
            </button>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-4">Exercise library</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {groups.map((g) => (
              <button key={g.name} onClick={() => setOpen(g.name)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${open === g.name ? "bg-terracotta-500 text-white" : "bg-white text-foreground"}`}>
                {g.name}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {current.items.map((it) => (
              <div key={it} className="bg-white rounded-xl p-5 shadow-sm text-foreground font-medium">{it}</div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-foreground mb-2">Ready for running or jumping?</h3>
            <p className="text-muted-foreground">
              Usually not before 12 weeks. First check: no leaking, no heaviness, no pain, and you can walk 30 minutes and hop gently on one leg comfortably. If unsure, ask a pelvic health physio.
            </p>
            <Link to="/guides" className="inline-block mt-3 text-terracotta-500 font-medium hover:underline">Read the guides →</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BeyondRecoveryPage;
