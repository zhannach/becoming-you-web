import { CLOSE_MESSAGES, ENCOURAGING_MESSAGES, GENTLE_MESSAGES } from "@/data/tracker-messages";

export interface Profile {
  heightCm: number;
  prePregnancyKg: number;
  desiredKg: number;
}

export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
}

export type MessageTone = "neutral" | "encourage" | "gentle" | "celebrate";

export interface TrackerSummary {
  latest?: Entry;
  bmi?: number;
  category?: string;
  /** 0..1, measured from the first logged weight toward the goal weight. */
  progress: number;
  /** Positive while still above the before-pregnancy weight. */
  kgToPrePregnancy?: number;
  /** The first logged weight, where progress starts. */
  startKg?: number;
  /** Kilograms moved toward the goal since the first entry. Negative means gained. */
  kgLost?: number;
  /** Kilograms still to go to the goal weight, never below zero. */
  kgToGoal?: number;
  message: { text: string; tone: MessageTone };
}

/** Local calendar date as YYYY-MM-DD. toISOString() would use UTC and can show tomorrow. */
export function today() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

/** YYYY-MM-DD strings compare correctly as text. */
export const isFutureDate = (date: string, todayDate = today()) => date > todayDate;

export const formatKg = (kg: number) => `${kg.toFixed(1)} kg`;

export function bmiOf(weightKg: number, heightCm: number) {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export function bmiCategory(bmi: number) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Healthy range";
  if (bmi < 30) return "Overweight";
  return "Obesity range";
}

export function summarise(profile: Profile | null, entries: Entry[]): TrackerSummary {
  const latest = entries[entries.length - 1];
  const previous = entries[entries.length - 2];
  const first = entries[0];

  const bmi = profile && latest ? bmiOf(latest.weightKg, profile.heightCm) : undefined;
  const kgToPrePregnancy = profile && latest ? latest.weightKg - profile.prePregnancyKg : undefined;

  let progress = 0;
  let kgLost: number | undefined;
  let kgToGoal: number | undefined;
  if (profile && first && latest) {
    const losing = profile.desiredKg < first.weightKg;
    const total = Math.abs(first.weightKg - profile.desiredKg);
    const done = losing ? first.weightKg - latest.weightKg : latest.weightKg - first.weightKg;
    progress = total === 0 ? 1 : Math.min(Math.max(done / total, 0), 1);
    kgLost = done;
    kgToGoal = Math.max(losing ? latest.weightKg - profile.desiredKg : profile.desiredKg - latest.weightKg, 0);
  }

  let message: TrackerSummary["message"];
  if (!profile) {
    message = { text: "Enter your details to start your journey.", tone: "neutral" };
  } else if (!latest) {
    message = { text: "Log your first weigh-in to start tracking.", tone: "neutral" };
  } else if (Math.abs(latest.weightKg - profile.prePregnancyKg) <= 1) {
    message = { text: CLOSE_MESSAGES[entries.length % CLOSE_MESSAGES.length], tone: "celebrate" };
  } else if (previous && latest.weightKg >= previous.weightKg) {
    message = { text: GENTLE_MESSAGES[entries.length % GENTLE_MESSAGES.length], tone: "gentle" };
  } else {
    message = { text: ENCOURAGING_MESSAGES[entries.length % ENCOURAGING_MESSAGES.length], tone: "encourage" };
  }

  return {
    latest,
    bmi,
    category: bmi === undefined ? undefined : bmiCategory(bmi),
    progress,
    kgToPrePregnancy,
    startKg: first?.weightKg,
    kgLost,
    kgToGoal,
    message,
  };
}
