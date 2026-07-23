"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";
import toast from "react-hot-toast";
export default function DescriptionGenerator() {
  const router = useRouter();

  const [prompt, setPrompt] = useState("");
  const [description, setDescription] = useState("");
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

  async function generateDescription() {

  if (!prompt) return;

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

  const res = await fetch("/api/description", {
    method: "POST",
    headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
},
    body: JSON.stringify({
      prompt,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error(data?.error || "Description generation failed");
    setLoading(false);
    return;
  }

  setDescription(data.description);

const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  const { error } = await supabase.from("user_descriptions").insert({
    user_id: user.id,
    description: data.description,
  });

  if (error) {
    console.error(error);
  }
}

setLoading(false);
}

async function copyDescription() {
  await navigator.clipboard.writeText(description);
  toast.success("Copied!");
}

  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          AI Description Generator
        </h1>

        <p className="mb-8 text-gray-400">
          Generate engaging descriptions with AI.
        </p>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your content..."
          className="w-full h-40 rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <button
          onClick={generateDescription}
          disabled={loading}
          className="mt-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 font-bold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Description"}
        </button>

        {description && (
          <div className="mt-10 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">
              📝 Generated Description
            </h2>

            <p className="whitespace-pre-wrap text-gray-300">
              {description}
            </p>
            <div className="mt-5 flex gap-3">

  <button
    onClick={copyDescription}
    className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
  >
    📋 Copy
  </button>

  <button
    onClick={() => toast.success("Added to Favorites ⭐")}
    className="rounded-lg bg-pink-600 px-4 py-2 hover:bg-pink-700"
  >
    ❤️ Favorite
  </button>

  <button
    onClick={() => setDescription("")}
    className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
  >
    🗑 Delete
  </button>

</div>
          </div>
        )}

      </div>
    </main>
  );
}