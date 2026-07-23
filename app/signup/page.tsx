"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";


export default function SignUpPage() {
  const router = useRouter();
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);

async function signUp() {
  setLoading(true);

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  setLoading(false);

  if (error) {
    alert(error.message);
    return;
  }

  alert("🎉 Account created! Check your email to verify your account.");

  router.push("/login");
}

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white">
      <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-gray-900 p-8">
        <h1 className="mb-6 text-4xl font-bold">
          Create Account
        </h1>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800 p-3"
/>

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="mb-6 w-full rounded-lg border border-gray-700 bg-gray-800 p-3"
/>

        <button
  onClick={signUp}
  disabled={loading}
  className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>
      </div>
    </main>
  );
}