"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";

export default function ScriptGenerator() {
  const router = useRouter();

  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [tone, setTone] = useState("Motivational");
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
const [history, setHistory] = useState<any[]>([]);
const deleteScript = async (id: number) => {
  const { error } = await supabase
    .from("user_scripts")
    .delete()
    .eq("id", id);

  if (error) {
    alert("Failed to delete script.");
    return;
  }

  setHistory((prev) => prev.filter((item) => item.id !== id));
};
  useEffect(() => {
   async function checkUser() {
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    router.push("/login");
    return;
  }

  const { data: scripts } = await supabase
    .from("user_scripts")
    .select("*")
    .eq("user_id", data.user.id)
    .order("created_at", { ascending: false });

  setHistory(scripts || []);
}

    checkUser();
  }, [router]);

  async function generateScript() {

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

  const res = await fetch("/api/generate-script", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.access_token}`,
  },
  body: JSON.stringify({
    // keep all your existing body fields exactly as they are
  }),
});

  const data = await res.json();

  if (!res.ok) {
    console.error(data?.error || "Script generation failed");
    setLoading(false);
    return;
  }

  setScript(data.script);

const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  const { data: newScript, error } = await supabase
    .from("user_scripts")
    .insert({
      user_id: user.id,
      script: data.script,
    })
    .select()
    .single();

  if (error) {
    console.error(error);
  } else {
    setHistory((prev) => [newScript, ...prev]);
  }
}

setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          AI Script Generator
        </h1>

        <p className="mb-8 text-gray-400">
          Generate engaging scripts for your content.
        </p>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Describe your video idea..."
          className="w-full h-40 rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <div className="mt-6 grid grid-cols-2 gap-4">

          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="rounded-xl bg-gray-900 p-4"
          >
            <option>YouTube</option>
            <option>Instagram</option>
            <option>TikTok</option>
            <option>Facebook</option>
          </select>

          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="rounded-xl bg-gray-900 p-4"
          >
            <option>Motivational</option>
            <option>Funny</option>
            <option>Professional</option>
            <option>Luxury</option>
            <option>Educational</option>
          </select>

        </div>

        <button
          onClick={generateScript}
          disabled={loading}
          className="mt-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 font-bold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Script"}
        </button>

        {script && (
          <div className="mt-10 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">
              📜 Generated Script
            </h2>

            <p className="whitespace-pre-wrap text-gray-300">
              {script}
            </p>
          </div>
        )}

      </div>
      {history.length > 0 && (
  <div className="mx-auto mt-10 max-w-3xl">
    <h2 className="mb-4 text-2xl font-bold">
      📜 Recent Scripts
    </h2>

    <div className="space-y-3">
      {history.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-gray-700 bg-gray-900 p-4"
        >
          <div
  key={item.id}
  className="flex items-start justify-between gap-4 rounded-xl border border-gray-700 bg-gray-900 p-4"
>
  <p className="whitespace-pre-wrap flex-1">
    {item.script}
  </p>

  <div className="flex gap-2">
    <button
      onClick={() => navigator.clipboard.writeText(item.script)}
      className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
    >
      📋 Copy
    </button>

    <button
      onClick={() => deleteScript(item.id)}
      className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
    >
      🗑 Delete
    </button>
  </div>
</div>
        </div>
      ))}
    </div>
  </div>
)}
    </main>
  );
}