"use client";
import PremiumSelect from "@/components/PremiumSelect";
import ToolLayout from "@/components/ToolLayout";
import PremiumTextarea from "@/components/PremiumTextarea";
import ResultCard from "@/components/ResultCard";
import PremiumButton from "@/components/PremiumButton";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { saveToProject } from "@/lib/saveToProject";
import { useEffect } from "react";
import ProjectSelector from "@/components/ProjectSelector";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { checkUsage } from "@/lib/checkUsage";
import { useState } from "react";



export default function CaptionGenerator() {
  const [projectId, setProjectId] = useState("");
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
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Viral");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  async function generateCaption() {

    if (!prompt) return;

setLoading(true);

const usage = await checkUsage();

if (!usage.allowed) {
  router.push("/upgrade");
  return;
}

const {
  data: { session },
} = await supabase.auth.getSession();

    const res = await fetch("/api/caption", {
      method: "POST",
      headers: {
  "Content-Type": "application/json",
  Authorization: `Bearer ${session?.access_token}`,
},
      body: JSON.stringify({
        prompt: `${prompt}
Platform: ${platform}
Tone: ${tone}`,
      }),
    });

    const data = await res.json();

setCaption(data.caption);
setHistory((prev) => [data.caption, ...prev].slice(0, 5));

const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  await supabase.from("user_captions").insert({
    user_id: user.id,
    caption: data.caption,
  });

  await saveToProject({
    projectId,
    type: "caption",
    content: data.caption,
  });
}

setLoading(false);
  }

  async function copyCaption() {
  await navigator.clipboard.writeText(caption);

  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
}

  return (
    <ToolLayout
  title="✨ AI Caption Generator"
  description="Generate engaging captions for every social platform using AI."
>
<div className="mb-6">
  <ProjectSelector
    value={projectId}
    onChange={setProjectId}
  />
</div>

        <PremiumTextarea
  value={prompt}
  onChange={setPrompt}
  placeholder="Example: A cinematic motorcycle ride through the mountains during sunset..."
/>

        <div className="grid grid-cols-2 gap-4 mt-6">

          <PremiumSelect
  value={platform}
  onChange={setPlatform}
  options={[
    "Instagram",
    "YouTube",
    "TikTok",
    "Facebook",
  ]}
/>

          <PremiumSelect
  value={tone}
  onChange={setTone}
  options={[
    "Viral",
    "Funny",
    "Professional",
    "Luxury",
    "Motivational",
  ]}
/>

        </div>

        <PremiumButton
  onClick={generateCaption}
  loading={loading}
>
  ✨ Generate Caption
</PremiumButton>

        {caption && (
  <ResultCard
    title="✨ Generated Caption"
    content={caption}
  />
        )}


      {history.length > 0 ? (
  <div className="mt-10 w-full max-w-3xl">
    <h2 className="mb-4 text-2xl font-bold">🕒 Recent Captions</h2>

    {history.map((item, index) => (
      <div
        key={index}
        className="group mb-4 rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-900 to-gray-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-400">
            Caption #{index + 1}
          </span>

          <span className="text-xs text-gray-500">
            AI Generated
          </span>
        </div>

        <p className="whitespace-pre-wrap leading-7 text-gray-300">
          {item}
        </p>
      </div>
    ))}
  </div>
) : (
  <div className="mt-12 w-full max-w-3xl rounded-3xl border border-dashed border-gray-700 bg-gray-900/50 p-10 text-center">
    <div className="text-5xl">✨</div>

    <h2 className="mt-4 text-2xl font-bold">
      No captions yet
    </h2>

    <p className="mt-2 text-gray-400">
      Generate your first AI caption and it will appear here.
    </p>
  </div>
)}
    </ToolLayout>
  );
}