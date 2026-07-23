"use client";

import { motion } from "framer-motion";

export default function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-16 w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-lg">✨ Caption Generator</h3>
        <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
          AI Ready
        </span>
      </div>

      <div className="rounded-xl bg-[#111827] p-4">
        <p className="text-gray-500 text-sm">Prompt</p>
        <p className="mt-1 text-white">Summer Travel Reel 🌴</p>
      </div>

      <div className="mt-4 rounded-xl bg-[#111827] p-4">
        <p className="text-gray-300">
          ✨ Lost in paradise 🌴 Every sunset writes a new story...
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button className="rounded-xl bg-blue-600 px-4 py-2 font-semibold">
          📋 Copy
        </button>

        <span className="text-green-400 text-sm">
          ⚡ Generated in 2.1s
        </span>
      </div>
    </motion.div>
  );
}