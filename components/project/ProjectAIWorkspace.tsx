"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { authenticatedJson } from "@/lib/authenticated-fetch";

type Props = {
  projectId: string;
  onContentCreated: () => void;
};

export default function ProjectAIWorkspace({
  projectId,
  onContentCreated,
}: Props) {
  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState("caption");
  const [loading, setLoading] = useState(false);

  const [tone, setTone] = useState("Professional");
  const [platform, setPlatform] = useState("Instagram");
  const [length, setLength] = useState("Medium");
  const [lastPrompt, setLastPrompt] = useState("");

  const generateContent = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = `/api/${type}`;

      const { response: res, data } = await authenticatedJson<{
        caption?: string;
        description?: string;
        hashtag?: string;
        hashtags?: string;
        hook?: string;
        result?: string;
        script?: string;
        title?: string;
        error?: string;
      }>(endpoint, { prompt, tone, platform, length });

      if (!res.ok) {
        const message = data?.error || "Failed to generate AI content.";
        toast.error(message);
        setLoading(false);
        return;
      }

      const content =
  data?.caption ||
  data?.hook ||
  data?.script ||
  data?.title ||
  data?.hashtags ||
  data?.description ||
  data?.result;

      if (!content) {
        toast.error("No AI response received.");
        setLoading(false);
        return;
      }

      const { error } = await supabase.from("project_items").insert({
        project_id: projectId,
        type,
        content,
      });

      if (error) {
  console.error(error);
  toast.error(error.message);
  setLoading(false);
  return;
}

      toast.success("Generated & saved successfully! 🎉");

setLastPrompt(prompt);
      setPrompt("");
      onContentCreated();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="mb-10 rounded-3xl border border-white/10 bg-white/5 p-8">

      <h2 className="mb-6 text-3xl font-bold">
        ✨ AI Workspace
      </h2>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe what you want AI to generate..."
        rows={5}
        className="w-full resize-none rounded-2xl border border-white/10 bg-[#161b22] p-5 text-white placeholder-gray-500 outline-none focus:border-blue-500"
      />

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="mt-2 flex justify-between text-sm text-gray-400">
  <span>{prompt.length} characters</span>

  <span>
    {prompt.length < 20
      ? "⚠️ Add more details for better results"
      : "✅ Good prompt"}
  </span>
</div>
</div>
<div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4 text-sm text-blue-300">
  💡 Tip: Be specific. Example: "Luxury car reel for Instagram targeting young entrepreneurs."
</div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
        >
          <option value="caption">📝 Caption</option>
          <option value="hook">🎣 Hook</option>
          <option value="title">🏷️ Title</option>
          <option value="script">🎬 Script</option>
          <option value="hashtag">#️⃣ Hashtag</option>
        </select>

        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
        >
          <option>Professional</option>
          <option>Funny</option>
          <option>Luxury</option>
          <option>Emotional</option>
          <option>Motivational</option>
        </select>

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
        >
          <option>Instagram</option>
          <option>YouTube</option>
          <option>TikTok</option>
          <option>LinkedIn</option>
          <option>X</option>
        </select>

        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
        >
          <option>Short</option>
          <option>Medium</option>
          <option>Long</option>
        </select>

      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={generateContent}
          disabled={loading || prompt.trim().length < 10}
          className="rounded-xl bg-blue-600 px-8 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 animate-ping rounded-full bg-white"></span>
              AI Thinking...
            </span>
          ) : (
            "🚀 Generate"
          )}
        </button>

        <button
          onClick={() => {
            if (lastPrompt) {
              setPrompt(lastPrompt);
              generateContent();
            }
          }}
          disabled={!lastPrompt || loading}
          className="rounded-xl border border-white/10 bg-[#161b22] px-8 py-3 font-semibold transition hover:bg-[#20262d] disabled:opacity-50"
        >
          🔄 Regenerate
        </button>
      </div>

    </div>
  );
}
