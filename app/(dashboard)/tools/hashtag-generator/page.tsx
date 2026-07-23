"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";

export default function HashtagGenerator() {
  const router = useRouter();

  const [topic, setTopic] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [loading, setLoading] = useState(false);
const [history, setHistory] = useState<any[]>([]);
const deleteHashtag = async (id: number) => {
  const { error } = await supabase
    .from("user_hashtags")
    .delete()
    .eq("id", id);

  if (error) {
    alert("Failed to delete hashtags.");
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

  const { data: hashtags } = await supabase
    .from("user_hashtags")
    .select("*")
    .eq("user_id", data.user.id)
    .order("created_at", { ascending: false });

  setHistory(hashtags || []);
}

    checkUser();
  }, [router]);

  async function generateHashtags() {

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

  const res = await fetch("/api/hashtag", {
    method: "POST",
    headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
},
    body: JSON.stringify({ topic }),
  });

  const data = await res.json();

setHashtags(data.hashtags);

const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  const { data: newHashtag, error } = await supabase
    .from("user_hashtags")
    .insert({
      user_id: user.id,
      hashtags: data.hashtags,
    })
    .select()
    .single();

  if (error) {
    console.error(error);
  } else {
    setHistory((prev) => [newHashtag, ...prev]);
  }
}

setLoading(false);
}

  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          #️⃣ AI Hashtag Generator
        </h1>

        <p className="mb-8 text-gray-400">
          Generate trending hashtags for your content.
        </p>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Describe your content..."
          className="h-40 w-full rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <button
          onClick={generateHashtags}
          disabled={loading}
          className="mt-8 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 font-bold disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Hashtags"}
        </button>

        {hashtags && (
          <div className="mt-10 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <h2 className="mb-4 text-2xl font-bold">
              #️⃣ Generated Hashtags
            </h2>

            <p className="whitespace-pre-wrap text-gray-300">
              {hashtags}
            </p>
          </div>
        )}

      </div>
      {history.length > 0 && (
  <div className="mx-auto mt-10 max-w-3xl">
    <h2 className="mb-4 text-2xl font-bold">
      #️⃣ Recent Hashtags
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
    {item.hashtags}
  </p>

  <div className="flex gap-2">
    <button
      onClick={() => navigator.clipboard.writeText(item.hashtags)}
      className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
    >
      📋 Copy
    </button>

    <button
      onClick={() => deleteHashtag(item.id)}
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