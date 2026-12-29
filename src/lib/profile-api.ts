import { supabase } from "@/integrations/supabase/client";

export interface UserProfile {
  firstName: string;
  lastName: string;
  practiceType: string;
  phone: string;
}

export async function loadUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("first_name, last_name, practice_type, phone")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    firstName: data.first_name ?? "",
    lastName: data.last_name ?? "",
    practiceType: data.practice_type ?? "",
    phone: data.phone ?? "",
  };
}

export async function saveUserProfile(userId: string, profile: UserProfile): Promise<void> {
  const payload = {
    user_id: userId,
    first_name: profile.firstName.trim(),
    last_name: profile.lastName.trim(),
    practice_type: profile.practiceType.trim(),
    phone: profile.phone.trim(),
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase.from("profiles").upsert(payload, { onConflict: "user_id" });
  if (error) throw error;

  // Keep auth user metadata in sync so Header and session metadata stay fresh.
  await supabase.auth.updateUser({
    data: {
      first_name: payload.first_name,
      last_name: payload.last_name,
      practice_type: payload.practice_type,
      phone: payload.phone,
    },
  });
}
