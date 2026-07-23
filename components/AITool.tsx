"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authenticatedJson } from "@/lib/authenticated-fetch";
import { checkUsage } from "@/lib/checkUsage";
import { initClientAnalytics, captureEvent } from "@/lib/analytics";
type Props = {
  title: string;
  description: string;
  buttonText: string;
  placeholder: string;
  resultTitle: string;
  apiRoute: string;
};
export default function AITool({
  title,
  description,
  buttonText,
  placeholder,
  resultTitle,
  apiRoute,
}: Props) {

  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();



  async function generate() {

    if (!topic) return;

    setLoading(true);

    const usage = await checkUsage();

    if (!usage.allowed) {
      router.push("/upgrade");
      setLoading(false);
      return;
    }

    try {
      const { response: res, data } = await authenticatedJson<
        Record<string, string | undefined>
      >(apiRoute, { topic });

      if (!res.ok) {
        toast.error(data?.error || "Failed to generate content.");
        return;
      }

      setResult(
  data?.result ||
  data?.ideas ||
  data?.hooks ||
  data?.caption ||
  data?.title ||
  data?.description ||
  data?.script ||
  data?.hashtags ||
  ""
);

      try {
        captureEvent("ai_generated", { apiRoute });
      } catch {}
    } catch (error) {
      console.error(error);
      toast.error("Unable to generate content.");
    } finally {
      setLoading(false);
    }
}

  async function copyResult() {
  if (!result) return;

  await navigator.clipboard.writeText(result);

  setCopied(true);

  toast.success("Copied!");

  setTimeout(() => {
    setCopied(false);
  }, 2000);
}

useEffect(() => {
  initClientAnalytics();
}, []);


  return (
    <main className="min-h-screen bg-[#0d1117] text-white p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-3 text-5xl font-bold">
          {title}
        </h1>

        <p className="mb-8 text-gray-400">
          {description}
        </p>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={placeholder}
          className="h-40 w-full rounded-xl border border-gray-700 bg-gray-900 p-4"
        />

        <button
          onClick={generate}
          disabled={loading}
className="mt-8 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-8 py-4 font-bold text-white shadow-xl shadow-blue-500/30 transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 disabled:opacity-50"        >
          {loading ? "Generating..." : buttonText}
        </button>

        {result && (
          <div className="mt-10 rounded-2xl border border-gray-700 bg-gray-900 p-6">
            <div className="mb-4 flex items-center justify-between">
  <h2 className="text-2xl font-bold">
    {resultTitle}
  </h2>

  <button
    onClick={copyResult}
    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700"
  >
    {copied ? "✅ Copied" : "📋 Copy"}
  </button>
</div>

<p className="whitespace-pre-wrap text-gray-300">
  {result}
</p>
          </div>
        )}

      </div>
    </main>
  );
}
