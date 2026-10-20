import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { sortEntries } from "@/lib/bmi-tracker";
import type { Entry, Profile } from "@/lib/bmi-tracker";
import { addWeighIn, loadTracker, saveProfileRow } from "@/lib/tracker-api";

const LOAD_ERROR = "Couldn't load your tracker. Refresh the page to try again.";
const SAVE_ERROR = "Couldn't save that. Check your connection and try again.";
const GUEST_KEY = "becoming-you-guest-tracker";

interface GuestData {
  profile: Profile | null;
  entries: Entry[];
}

const readGuest = (): GuestData => {
  try {
    const parsed = JSON.parse(localStorage.getItem(GUEST_KEY) ?? "null");
    return { profile: parsed?.profile ?? null, entries: sortEntries(parsed?.entries ?? []) };
  } catch {
    return { profile: null, entries: [] };
  }
};

const writeGuest = (data: GuestData) => {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(data));
  } catch {
    // Storage full or disabled: keep working in memory.
  }
};

/**
 * Tracker data for the current visitor. Signed-in users load and save to the database.
 * Signed-out visitors keep their data in this browser's localStorage.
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
      const guest = readGuest();
      setProfile(guest.profile);
      setEntries(guest.entries);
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
      } else {
        writeGuest({ ...readGuest(), profile: next });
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
        const guest = readGuest();
        const next = sortEntries([...guest.entries, { id: `${date}-${Date.now()}`, date, weightKg }]);
        writeGuest({ ...guest, entries: next });
        setEntries(next);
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
