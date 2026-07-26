"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-5 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
  🚀 Join CreatorAI Today
</div>

<p className="mt-8 text-lg font-semibold text-blue-300">
🔥 Join creators building content faster every day.
</p>
<div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">

  <span>🔒 Secure Payments</span>

  <span>⚡ Fast AI</span>

  <span>🚫 No Ads for Premium</span>

</div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="
          relative
          overflow-hidden
          rounded-[40px]
          border
          border-white/10
          bg-gradient-to-br
          from-blue-600/20
          via-indigo-600/20
          to-purple-600/20
          px-8
          py-24
          text-center
          backdrop-blur-xl
        "
      >

        {/* Background Glow */}

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-purple-500/20 blur-[120px]" />

        <div className="relative">

          <h2 className="text-5xl font-black leading-tight md:text-6xl">
            Ready to Supercharge
            <br />
            Your Content?
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-xl text-gray-300">
            Create viral captions, titles, hooks, hashtags and scripts in seconds with AI.

Upgrade anytime to remove ads and unlock unlimited generations.
          </p>

          <Link
            href="/signup"
            className="
              mt-10
              inline-flex
              items-center
              rounded-2xl
              bg-gradient-to-r
              from-blue-500
              via-indigo-500
              to-purple-600
              px-10
              py-5
              text-lg
              font-bold
              shadow-2xl
              shadow-blue-500/30
              transition-all
              duration-300
              hover:scale-105
               hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]
            "
          >
            🚀 Try CreatorAI Free
          </Link>
          <p className="mt-6 text-sm text-gray-400">
  ⭐ Free daily AI generations • Upgrade anytime • Cancel anytime
</p>

        </div>

      </motion.div>

    </section>
  );
}