import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTracker } from "@/hooks/useTracker";
import { formatKg, isFutureDate, summarise, today } from "@/lib/bmi-tracker";
import type { MessageTone, Profile } from "@/lib/bmi-tracker";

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

  useEffect(() => {
    setHeightCm(initial ? String(initial.heightCm) : "");
    setPrePregnancyKg(initial ? String(initial.prePregnancyKg) : "");
    setDesiredKg(initial ? String(initial.desiredKg) : "");
  }, [initial]);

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
  onAdd: (date: string, weightKg: number) => Promise<boolean>;
}

const EntryForm = ({ onAdd }: EntryFormProps) => {
  const [date, setDate] = useState(today());
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const kg = Number(weight);
    if (!date || !(kg > 0)) return;
    if (isFutureDate(date)) {
      setError("You can only log today or a past date.");
      return;
    }
    setError("");
    const saved = await onAdd(date, kg);
    if (saved) setWeight("");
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
  const { signedIn, checking, loading, error, profile, entries, saveProfile, addEntry } = useTracker();
  const summary = summarise(profile, entries);

  const progressPercent = Math.round(summary.progress * 100);
  const startLabel = summary.startKg === undefined ? "—" : formatKg(summary.startKg);
  const goalLabel = profile ? formatKg(profile.desiredKg) : "—";
  const changeLabel =
    summary.kgChanged === undefined
      ? ""
      : summary.kgChanged === 0
        ? "No change since start"
        : `${summary.kgChanged > 0 ? "Gained" : "Lost"} ${formatKg(Math.abs(summary.kgChanged))} since start`;
  const goalDistanceLabel =
    summary.kgFromGoal === undefined
      ? ""
      : summary.kgFromGoal === 0
        ? "At your goal"
        : `${formatKg(Math.abs(summary.kgFromGoal))} ${summary.kgFromGoal > 0 ? "above" : "below"} your goal`;

  return (
    <div className="space-y-6">
      {!checking && !signedIn && (
        <div className="rounded-2xl border border-terracotta-100 bg-white p-6 text-sm text-foreground">
          <Link to="/login" state={{ from: "/tracker" }} className="font-medium text-terracotta-500 hover:underline">
            Sign in
          </Link>{" "}
          to back up and sync your details and weigh-ins across devices. Until then they are saved in this browser and will sync automatically when you sign in.
        </div>
      )}
      {loading && <p className="text-sm text-muted-foreground">Loading your tracker…</p>}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-semibold text-foreground">Your details</h3>
            <ProfileForm initial={profile} onSave={saveProfile} />
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-semibold text-foreground">Log your weight</h3>
            <EntryForm onAdd={addEntry} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex shrink-0 flex-col items-center">
              <svg
                viewBox="0 0 200 200"
                className="h-48 w-48"
                role="img"
                aria-label={`${progressPercent}% of the way from ${startLabel} to ${goalLabel}`}
              >
                <circle cx="100" cy="100" r={RING_RADIUS} stroke="#f6e3dc" strokeWidth="16" fill="none" />
                <circle
                  cx="100"
                  cy="100"
                  r={RING_RADIUS}
                  stroke="#c2410c"
                  strokeWidth="16"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * (1 - summary.progress)}
                  transform="rotate(-90 100 100)"
                />
                <text x="100" y="106" textAnchor="middle" fontSize="24" fontWeight="500" fill="#1f1f1f">
                  {progressPercent}%
                </text>
                <text x="100" y="12" textAnchor="middle" fontSize="12" fill="#6b6b66">
                  Start {startLabel}
                </text>
                <text x="100" y="196" textAnchor="middle" fontSize="12" fill="#6b6b66">
                  Goal {goalLabel}
                </text>
              </svg>
              {changeLabel && (
                <div className="mt-1 space-y-0.5 text-center text-sm text-foreground">
                  <p>{changeLabel}</p>
                  <p>{goalDistanceLabel}</p>
                </div>
              )}
            </div>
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
                  {profile && (
                    <ReferenceLine
                      y={profile.prePregnancyKg}
                      stroke="#c2410c"
                      strokeDasharray="4 4"
                      label={{ value: "Before pregnancy", position: "insideTopRight", fontSize: 12 }}
                    />
                  )}
                  {profile && (
                    <ReferenceLine
                      y={profile.desiredKg}
                      stroke="#16a34a"
                      strokeDasharray="4 4"
                      label={{ value: "Goal", position: "insideBottomRight", fontSize: 12 }}
                    />
                  )}
                  <Line type="monotone" dataKey="kg" stroke="#c2410c" strokeWidth={2} dot />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BmiTracker;
