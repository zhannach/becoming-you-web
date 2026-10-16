import { useState } from "react";
import type { FormEvent } from "react";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatKg, isFutureDate, summarise, today } from "@/lib/bmi-tracker";
import type { Entry, MessageTone, Profile } from "@/lib/bmi-tracker";

const inputClass = "mt-1 w-full rounded-lg border border-terracotta-100 bg-white px-3 py-2 text-foreground";
const buttonClass = "rounded-full bg-terracotta-500 px-5 py-2 font-medium text-white hover:opacity-90";

const RING_RADIUS = 70;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const toneClass: Record<MessageTone, string> = {
  neutral: "bg-cream-100 text-foreground",
  encourage: "bg-terracotta-100 text-foreground",
  gentle: "bg-white text-foreground border border-terracotta-100",
  celebrate: "bg-terracotta-500 text-white",
};

interface ProfileFormProps {
  initial: Profile | null;
  onSave: (profile: Profile) => void;
}

const ProfileForm = ({ initial, onSave }: ProfileFormProps) => {
  const [heightCm, setHeightCm] = useState(initial ? String(initial.heightCm) : "");
  const [prePregnancyKg, setPrePregnancyKg] = useState(initial ? String(initial.prePregnancyKg) : "");
  const [desiredKg, setDesiredKg] = useState(initial ? String(initial.desiredKg) : "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const profile = {
      heightCm: Number(heightCm),
      prePregnancyKg: Number(prePregnancyKg),
      desiredKg: Number(desiredKg),
    };
    if (![profile.heightCm, profile.prePregnancyKg, profile.desiredKg].every((v) => v > 0)) return;
    onSave(profile);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="block text-sm">
        Height (cm)
        <input className={inputClass} type="number" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
      </label>
      <label className="block text-sm">
        Before pregnancy (kg)
        <input className={inputClass} type="number" value={prePregnancyKg} onChange={(e) => setPrePregnancyKg(e.target.value)} />
      </label>
      <label className="block text-sm">
        Desired weight (kg)
        <input className={inputClass} type="number" value={desiredKg} onChange={(e) => setDesiredKg(e.target.value)} />
      </label>
      <button className={buttonClass} type="submit">
        Save
      </button>
    </form>
  );
};

interface EntryFormProps {
  onAdd: (date: string, weightKg: number) => void;
}

const EntryForm = ({ onAdd }: EntryFormProps) => {
  const [date, setDate] = useState(today());
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const kg = Number(weight);
    if (!date || !(kg > 0)) return;
    if (isFutureDate(date)) {
      setError("You can only log today or a past date.");
      return;
    }
    setError("");
    onAdd(date, kg);
    setWeight("");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <label className="block text-sm">
        Date
        <input
          className={inputClass}
          type="date"
          max={today()}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setError("");
          }}
        />
      </label>
      <label className="block text-sm">
        Current weight (kg)
        <input className={inputClass} type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} />
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <button className={buttonClass} type="submit">
        Add entry
      </button>
    </form>
  );
};

const BmiTracker = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const summary = summarise(profile, entries);

  const addEntry = (date: string, weightKg: number) => {
    setEntries((prev) =>
      [...prev, { id: `${date}-${Date.now()}`, date, weightKg }].sort((a, b) => a.date.localeCompare(b.date)),
    );
  };

  const progressPercent = Math.round(summary.progress * 100);

  return (
    <div className="grid gap-6 md:grid-cols-[300px_1fr]">
      <div className="space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold text-foreground">Your details</h3>
          <ProfileForm initial={profile} onSave={setProfile} />
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 font-semibold text-foreground">Log your weight</h3>
          <EntryForm onAdd={addEntry} />
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-white p-6 shadow-sm">
          <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0" role="img" aria-label={`${progressPercent}% of the way to your goal`}>
            <circle cx="80" cy="80" r={RING_RADIUS} stroke="#f6e3dc" strokeWidth="14" fill="none" />
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              stroke="#c2410c"
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE * (1 - summary.progress)}
              transform="rotate(-90 80 80)"
            />
            <text x="80" y="88" textAnchor="middle" fontSize="24" fontWeight="700" fill="#1f1f1f">
              {progressPercent}%
            </text>
          </svg>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Current weight</p>
            <p className="text-3xl font-bold text-foreground">{summary.latest ? formatKg(summary.latest.weightKg) : "—"}</p>
            <p className="text-sm text-muted-foreground">
              BMI {summary.bmi ? summary.bmi.toFixed(1) : "—"}
              {summary.category ? ` · ${summary.category}` : ""}
            </p>
          </div>
        </div>

        <div className={`rounded-2xl p-6 text-lg ${toneClass[summary.message.tone]}`}>{summary.message.text}</div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          {entries.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">Your progress chart appears after the first entry.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={entries.map((e) => ({ date: e.date, kg: e.weightKg }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis domain={["auto", "auto"]} fontSize={12} />
                <Tooltip />
                {profile && <ReferenceLine y={profile.prePregnancyKg} stroke="#c2410c" strokeDasharray="4 4" label="Before pregnancy" />}
                {profile && <ReferenceLine y={profile.desiredKg} stroke="#16a34a" strokeDasharray="4 4" label="Goal" />}
                <Line type="monotone" dataKey="kg" stroke="#c2410c" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default BmiTracker;
