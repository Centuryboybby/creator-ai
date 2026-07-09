"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
export default function LoginPage() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();
async function login() {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert(error.message);
  } else {
    router.push("/dashboard");;
  }
}
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white">
      <div className="w-full max-w-md rounded-2xl border border-gray-700 bg-gray-900 p-8">

        <h1 className="mb-6 text-4xl font-bold">
          Login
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
  onClick={login}
  className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-3 font-bold"
>
  Login
</button>

      </div>
    </main>
  );
}