import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  addWorkoutDay,
  loadWorkoutDays,
  normalizeWorkoutDays,
  removeWorkoutDay,
  syncGuestWorkoutDays,
} from "@/lib/workout-days-api";

const GUEST_KEY = "becoming-you-tracker";

const readGuestDays = (): string[] => {
  try {
    return normalizeWorkoutDays(JSON.parse(localStorage.getItem(GUEST_KEY) ?? "[]"));
  } catch {
    return [];
  }
};

const writeGuestDays = (days: string[]) => {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(days));
  } catch {
    // Storage full or disabled: keep working in memory.
  }
};

const clearGuestDays = () => {
  try {
    localStorage.removeItem(GUEST_KEY);
  } catch {
    // Ignore storage removal errors.
  }
};

/**
 * Tracks "I moved today" days for Beyond Recovery.
 * Signed-in users sync to Supabase (`public.workout_days`); guests store locally
 * and automatically migrate their local days on sign-in.
 */
export function useWorkoutDays() {
  const { user, loading: authLoading } = useAuth();
  const userId = authLoading ? undefined : (user?.id ?? null);
  const [days, setDays] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId === undefined) return;
    if (userId === null) {
      setDays(readGuestDays());
      return;
    }

    let cancelled = false;
    setLoading(true);
    const guestDays = readGuestDays();

    const load = guestDays.length > 0
      ? syncGuestWorkoutDays(userId, guestDays).then((merged) => {
          clearGuestDays();
          if (!cancelled) {
            toast.success("Synced your movement days to your account.");
          }
          return merged;
        })
      : loadWorkoutDays(userId);

    load
      .then((loaded) => {
        if (!cancelled) setDays(loaded);
      })
      .catch(() => {
        if (!cancelled) toast.error("Couldn't load your movement days.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const toggleDay = useCallback(
    async (dateStr: string) => {
      const exists = days.includes(dateStr);
      const next = exists ? days.filter((d) => d !== dateStr) : [...days, dateStr].sort();

      if (!userId) {
        setDays(next);
        writeGuestDays(next);
        return;
      }

      const previous = days;
      setDays(next);
      try {
        if (exists) {
          await removeWorkoutDay(userId, dateStr);
        } else {
          await addWorkoutDay(userId, dateStr);
        }
      } catch {
        setDays(previous);
        toast.error("Couldn't save your movement log. Please try again.");
      }
    },
    [days, userId],
  );

  return {
    signedIn: Boolean(userId),
    checking: userId === undefined,
    loading,
    days,
    toggleDay,
  };
}
