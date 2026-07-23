"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";

export default function TitleGenerator() {
  const router = useRouter();

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
      }
    }

    checkUser();
  }, [router]);
  const [topic, setTopic] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
const [history, setHistory] = useState<string[]>([]);
  async function generateTitle() {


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

    const res = await fetch("/api/title", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
},
      body: JSON.stringify({ topic }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error(data?.error || "Title generation failed");
      setLoading(false);
      return;
    }

    setTitle(data.title);
setHistory((prev) => [data.title, ...prev].slice(0, 5));

const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  const { error } = await supabase.from("user_titles").insert({
    user_id: user.id,
    title: data.title,
  });

  if (error) {
    console.error(error);
  }
}

setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          AI Title Generator
        </h1>

        <p className="mb-8 text-gray-400">
          Generate catchy titles for YouTube, Instagram and more.
        </p>

        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Example: How I gained 100k subscribers"
          className="w-full rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <button
          onClick={generateTitle}
          disabled={loading}
          className="mt-6 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 font-bold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Title"}
        </button>

        {title && (
          <div className="mt-8 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h2 className="mb-3 text-2xl font-bold">
              🎬 Generated Title
            </h2>

            <p>{title}</p>
          </div>
        )}

      </div>
    </main>
  );
}