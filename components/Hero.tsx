"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden px-6 py-24">

      {/* Background Glow */}
      <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-10 top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />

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
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-xl"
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
          className="mt-8 max-w-2xl text-xl text-gray-400"
        >
          Generate captions, titles, hashtags, hooks and content ideas
          with AI in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >

          <Link
            href="/signup"
            className="rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-8 py-4 font-bold shadow-lg transition hover:scale-105"
          >
            🚀 Start Free
          </Link>

          <Link
            href="/dashboard"
            className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-bold backdrop-blur-xl transition hover:border-blue-400"
          >
            Dashboard →
          </Link>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-gray-500"
        >
          ⭐⭐⭐⭐⭐ Trusted by creators building faster with AI
        </motion.div>

      </div>

    </section>
  );
}