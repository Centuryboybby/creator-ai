"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-4 inline-flex rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
  💎 Pricing
</div>
      <div className="mb-16 text-center">

        <h2 className="text-4xl font-black">
        Choose the Perfect Plan 🚀        
</h2>

        <p className="mt-4 text-gray-400">
          Start free. Upgrade whenever you're ready.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2">

        {/* FREE */}

        <motion.div
          whileHover={{
  y: -10,
  scale: 1.03,
}}
          className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >

          <h3 className="text-3xl font-bold">
            Free
          </h3>

          <p className="mt-2 text-gray-400">
            Perfect for getting started.
          </p>

          <h2 className="mt-8 text-5xl font-black">
            ₹0
          </h2>

          <ul className="mt-8 space-y-4 text-gray-300">

            <li>✅ Access to all AI tools</li>
<li>✅ 5 AI generations/day</li>
<li>✅ Ads supported</li>
<li>✅ Basic support</li>

          </ul>
          <Link
  href="/signup"
  className="mt-10 block rounded-2xl border border-white/10 py-3 text-center font-semibold transition hover:border-blue-500 hover:bg-white/10"
>
  Get Started
</Link>

        </motion.div>

        {/* PRO */}

        <motion.div
whileHover={{
  y: -10,
  scale: 1.03,
}}          className="rounded-3xl border border-blue-500 bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-10 backdrop-blur-xl shadow-2xl shadow-blue-500/20"
        >

          <span className="rounded-full bg-blue-500 px-4 py-2 text-sm font-bold">
            MOST POPULAR
          </span>

          <h3 className="mt-6 text-3xl font-bold">
            Creator Pro
          </h3>

          <p className="mt-2 text-gray-300">
            Built for serious creators.
          </p>

          <h2 className="mt-8 text-5xl font-black">
            ₹199
            <p className="mt-3 rounded-xl bg-green-500/10 py-2 text-center text-sm font-semibold text-green-400">
  Less than ₹7/day ☕
</p>
            <span className="text-xl text-gray-300">
              /month
            </span>
          </h2>

          <ul className="mt-8 space-y-4 text-white">

            <li>♾️ Unlimited AI generations</li>
<li>🚫 Completely ad-free</li>
<li>💾 Unlimited saved projects</li>
<li>⚡ Faster AI responses</li>
<li>🎯 Priority support</li>
<li>🚀 All future premium features</li>

          </ul>
          <Link
  href="/upgrade"
  className="mt-10 block rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 py-3 text-center font-bold transition hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30"
>
  Unlock Creator Pro 🚀
</Link>

        </motion.div>

        <p className="mt-4 text-center text-sm text-gray-400">
  Cancel anytime • Instant activation
</p>

      </div>
    </section>
  );
}