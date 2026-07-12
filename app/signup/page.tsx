"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
export default function SignUpPage() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

async function signUp() {
  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    alert(error.message);
  } else {
    alert("🎉 Account created! Check your email to verify your account.");
  }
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
  className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-3 font-bold"
>
  Sign Up
</button>
      </div>
    </main>
  );
}