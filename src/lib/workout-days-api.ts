import { supabase } from "@/integrations/supabase/client";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function normalizeWorkoutDays(days: unknown): string[] {
  if (!Array.isArray(days)) return [];
  const unique = new Set<string>();
  for (const d of days) {
    if (typeof d === "string" && ISO_DATE_RE.test(d)) {
      unique.add(d);
    }
  }
  return Array.from(unique).sort();
}

export async function loadWorkoutDays(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from("workout_days")
    .select("entry_date")
    .eq("user_id", userId)
    .order("entry_date", { ascending: true });

  if (error) throw error;
  return (data ?? []).map((row) => row.entry_date);
}

export async function syncGuestWorkoutDays(userId: string, guestDays: string[]): Promise<string[]> {
  const valid = normalizeWorkoutDays(guestDays);
  if (valid.length > 0) {
    const rows = valid.map((entry_date) => ({ user_id: userId, entry_date }));
    const { error } = await supabase
      .from("workout_days")
      .upsert(rows, { onConflict: "user_id,entry_date", ignoreDuplicates: true });
    if (error) throw error;
  }
  return loadWorkoutDays(userId);
}

export async function addWorkoutDay(userId: string, entryDate: string): Promise<void> {
  const { error } = await supabase
    .from("workout_days")
    .upsert({ user_id: userId, entry_date: entryDate }, { onConflict: "user_id,entry_date", ignoreDuplicates: true });
  if (error) throw error;
}

export async function removeWorkoutDay(userId: string, entryDate: string): Promise<void> {
  const { error } = await supabase
    .from("workout_days")
    .delete()
    .eq("user_id", userId)
    .eq("entry_date", entryDate);
  if (error) throw error;
}
