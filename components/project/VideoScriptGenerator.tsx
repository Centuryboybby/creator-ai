"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function VideoScriptGenerator() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [duration, setDuration] = useState("60 seconds");
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState("");

  async function generate() {
    if (!topic.trim()) {
      toast.error("Enter a topic");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/generate-script", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          platform,
          duration,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed");
      } else {
        setScript(data.script);
        toast.success("Script Generated 🚀");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-5">

      <h2 className="text-2xl font-bold">
        🎬 Video Script Generator
      </h2>

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Video topic..."
        className="w-full rounded-xl bg-black/20 p-3 border border-white/10"
      />

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
        className="w-full rounded-xl bg-black/20 p-3 border border-white/10"
      >
        <option>YouTube</option>
        <option>Instagram</option>
        <option>TikTok</option>
      </select>

      <select
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full rounded-xl bg-black/20 p-3 border border-white/10"
      >
        <option>30 seconds</option>
        <option>60 seconds</option>
        <option>90 seconds</option>
      </select>

      <button
        onClick={generate}
        disabled={loading}
        className="w-full rounded-xl bg-blue-600 py-3 hover:bg-blue-700"
      >
        {loading ? "Generating..." : "Generate Script"}
      </button>

      {script && (
        <textarea
          readOnly
          value={script}
          className="h-96 w-full rounded-xl bg-black/20 p-4 border border-white/10"
        />
      )}

    </div>
  );
}