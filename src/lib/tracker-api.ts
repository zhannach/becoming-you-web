import { supabase } from "@/integrations/supabase/client";
import { sortEntries } from "@/lib/bmi-tracker";
import type { Entry, Profile } from "@/lib/bmi-tracker";

// Health data. Row-level security limits every query to the signed-in account.

interface ProfileRow {
  height_cm: number;
  pre_pregnancy_kg: number;
  desired_kg: number;
}

interface WeighInRow {
  id: string;
  entry_date: string;
  weight_kg: number;
}

export interface TrackerData {
  profile: Profile | null;
  entries: Entry[];
}

export const profileFromRow = (row: ProfileRow): Profile => ({
  heightCm: Number(row.height_cm),
  prePregnancyKg: Number(row.pre_pregnancy_kg),
  desiredKg: Number(row.desired_kg),
});

export const entryFromRow = (row: WeighInRow): Entry => ({
  id: row.id,
  date: row.entry_date,
  weightKg: Number(row.weight_kg),
});

export async function loadTracker(userId: string): Promise<TrackerData> {
  const [profileResult, entriesResult] = await Promise.all([
    supabase
      .from("tracker_profiles")
      .select("height_cm, pre_pregnancy_kg, desired_kg")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("weigh_ins")
      .select("id, entry_date, weight_kg")
      .eq("user_id", userId)
      .order("entry_date", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  if (profileResult.error) throw profileResult.error;
  if (entriesResult.error) throw entriesResult.error;

  return {
    profile: profileResult.data ? profileFromRow(profileResult.data) : null,
    entries: (entriesResult.data ?? []).map(entryFromRow),
  };
}

export async function saveProfileRow(userId: string, profile: Profile): Promise<void> {
  const { error } = await supabase.from("tracker_profiles").upsert(
    {
      user_id: userId,
      height_cm: profile.heightCm,
      pre_pregnancy_kg: profile.prePregnancyKg,
      desired_kg: profile.desiredKg,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );
  if (error) throw error;
}

export async function addWeighIn(userId: string, date: string, weightKg: number): Promise<Entry> {
  const { data, error } = await supabase
    .from("weigh_ins")
    .insert({ user_id: userId, entry_date: date, weight_kg: weightKg })
    .select("id, entry_date, weight_kg")
    .single();
  if (error) throw error;
  return entryFromRow(data);
}

/**
 * Merges guest localStorage tracker data into the user's Supabase account without
 * overwriting an existing remote profile or duplicating already-synced weigh-ins.
 */
export async function syncGuestTracker(userId: string, guest: TrackerData): Promise<TrackerData> {
  const remote = await loadTracker(userId);
  let mergedProfile = remote.profile;
  const mergedEntries = [...remote.entries];

  if (!remote.profile && guest.profile) {
    await saveProfileRow(userId, guest.profile);
    mergedProfile = guest.profile;
  }

  if (guest.entries.length > 0) {
    const existingKeys = new Set(remote.entries.map((e) => `${e.date}:${e.weightKg}`));
    const missing = guest.entries.filter((e) => !existingKeys.has(`${e.date}:${e.weightKg}`));

    if (missing.length > 0) {
      const { data, error } = await supabase
        .from("weigh_ins")
        .insert(missing.map((e) => ({ user_id: userId, entry_date: e.date, weight_kg: e.weightKg })))
        .select("id, entry_date, weight_kg");
      if (error) throw error;
      mergedEntries.push(...(data ?? []).map(entryFromRow));
    }
  }

  return {
    profile: mergedProfile,
    entries: sortEntries(mergedEntries),
  };
}
