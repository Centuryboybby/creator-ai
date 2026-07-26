"use client";

import { motion } from "framer-motion";
import HeroPreview from "./HeroPreview";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-violet-100 px-6 py-24 dark:from-[#0b1120] dark:via-[#111827] dark:to-[#0f172a]">

      {/* Background Glow */}
      <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-10 top-20 h-96 w-96 rounded-full bg-purple-500/6 dark:bg-purple-500/10 blur-[140px]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
<div className="mb-8 flex flex-wrap justify-center gap-3">

  {[
    "✍️ Captions",
    "🎬 Titles",
    "🎣 Hooks",
    "💡 Ideas",
    "#️⃣ Hashtags",
  ].map((tool) => (
    <span
      key={tool}
      className="rounded-full border border-slate-300 bg-white/80 px-4 py-2 text-sm text-slate-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
    >
      {tool}
    </span>
  ))}

</div>
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
        >
          ✨ AI Powered Content Creation
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 max-w-4xl text-5xl font-black leading-tight md:text-7xl"
        >
          Create
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            {" "}Viral Content{" "}
          </span>
          10x Faster
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-2xl text-xl text-slate-600 dark:text-gray-400"
        >
         Generate captions, titles, hashtags, hooks and viral content ideas with AI.

✨ No credit card required.
🎁 Free daily generations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >

          <Link
  href="/tools/title-generator"
  className="rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-8 py-4 font-bold shadow-lg transition hover:scale-105"
>
  🚀 Try AI Free
</Link>

          <Link
  href="/signup"
            className="rounded-2xl border border-slate-300 bg-white/80 px-8 py-4 font-bold text-slate-800 shadow-md backdrop-blur-xl transition hover:scale-105 hover:border-blue-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            Create Free Account →
          </Link>

        </motion.div>

        <p className="mt-4 text-center text-sm text-slate-500 dark:text-gray-400">
  🎁 Free daily AI generations • Upgrade anytime for Unlimited
</p>

        <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
  className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4"
>
  {[
    { value: "6+", label: "AI Tools" },
    { value: "24/7", label: "Available" },
    { value: "<3s", label: "Generation" },
    { value: "100%", label: "Secure" },
  ].map((item) => (
    <div
      key={item.label}
      className="rounded-2xl border border-slate-300 bg-white/80 px-6 py-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
    >
      <h3 className="text-2xl font-black text-blue-400">
        {item.value}
      </h3>

      <p className="mt-1 text-sm text-slate-600 dark:text-gray-400">
        {item.label}
      </p>
    </div>
  ))}
</motion.div>

      </div>

    </section>
  );
}