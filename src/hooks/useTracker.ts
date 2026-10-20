import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { sortEntries } from "@/lib/bmi-tracker";
import type { Entry, Profile } from "@/lib/bmi-tracker";
import { addWeighIn, loadTracker, saveProfileRow } from "@/lib/tracker-api";

const LOAD_ERROR = "Couldn't load your tracker. Refresh the page to try again.";
const SAVE_ERROR = "Couldn't save that. Check your connection and try again.";

/**
 * Tracker data for the current visitor. Signed-in users load and save to Supabase.
 * Signed-out visitors keep their data in memory until the page reloads.
 */
export function useTracker() {
  // undefined while the session is being checked, null when signed out.
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUserId(data.session?.user.id ?? null));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (userId === undefined) return;
    if (userId === null) {
      setProfile(null);
      setEntries([]);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    loadTracker(userId)
      .then((data) => {
        if (cancelled) return;
        setProfile(data.profile);
        setEntries(data.entries);
      })
      .catch(() => {
        if (!cancelled) setError(LOAD_ERROR);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const saveProfile = useCallback(
    async (next: Profile) => {
      setError(null);
      if (userId) {
        try {
          await saveProfileRow(userId, next);
        } catch {
          setError(SAVE_ERROR);
          return false;
        }
      }
      setProfile(next);
      return true;
    },
    [userId],
  );

  const addEntry = useCallback(
    async (date: string, weightKg: number) => {
      setError(null);
      if (!userId) {
        setEntries((prev) => sortEntries([...prev, { id: `${date}-${Date.now()}`, date, weightKg }]));
        return true;
      }
      try {
        const entry = await addWeighIn(userId, date, weightKg);
        setEntries((prev) => sortEntries([...prev, entry]));
        return true;
      } catch {
        setError(SAVE_ERROR);
        return false;
      }
    },
    [userId],
  );

  return {
    signedIn: Boolean(userId),
    checking: userId === undefined,
    loading,
    error,
    profile,
    entries,
    saveProfile,
    addEntry,
  };
}
