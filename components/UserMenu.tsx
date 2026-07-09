"use client";

import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function UserMenu() {
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={logout}
        className="rounded-xl bg-red-600 px-5 py-2 font-semibold transition hover:bg-red-700"
      >
        🚪 Logout
      </button>
    </div>
  );
}