import { supabase } from "@/lib/supabase";

export async function requireUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}