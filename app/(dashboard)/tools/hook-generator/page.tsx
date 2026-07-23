"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";

export default function HookGenerator() {
  const router = useRouter();

  const [topic, setTopic] = useState("");
  const [hooks, setHooks] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      }
    }

    checkUser();
  }, [router]);

  async function generateHooks() {

  if (!topic) return;

setLoading(true);

const usage = await checkUsage();

if (!usage.allowed) {
  router.push("/upgrade");
  setLoading(false);
  return;
}

const {
  data: { session },
} = await supabase.auth.getSession();

  const res = await fetch("/api/hook", {
    method: "POST",
   headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
},
    body: JSON.stringify({ topic }),
  });

  const data = await res.json();

    if (!res.ok) {
      console.error(data?.error || "Hook generation failed");
      setLoading(false);
      return;
    }

    setHooks(data.hook || data.hooks || "");

  setLoading(false);
}

  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          🎣 AI Hook Generator
        </h1>

        <p className="mb-8 text-gray-400">
          Generate viral hooks that grab attention instantly.
        </p>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Describe your content..."
          className="h-40 w-full rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <button
          onClick={generateHooks}
          disabled={loading}
          className="mt-8 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 font-bold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Hooks"}
        </button>

        {hooks && (
          <div className="mt-10 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">
              🎣 Generated Hooks
            </h2>

            <p className="whitespace-pre-wrap text-gray-300">
              {hooks}
            </p>
          </div>
        )}

      </div>
    </main>
  );
}