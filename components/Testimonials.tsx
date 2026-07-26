"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rajat Sharma",
    role: "YouTube Creator",
    avatar: "👨",
    text: "CreatorAI writes better captions than I do. It has become part of my daily workflow.",
  },
  {
    name: "Sarah Wilson",
    role: "Instagram Creator",
    avatar: "👩",
    text: "I doubled my Instagram engagement after using the AI hooks and captions.",
  },
  {
    name: "Ryan Mitchell",
    role: "Content Marketer",
    avatar: "🧔",
    text: "This tool saves me hours every week. The Premium plan is absolutely worth it.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-16 text-center">

  <div className="mb-4 inline-flex rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-300">
    ⭐ Testimonials
  </div>

  <h2 className="text-4xl font-black">
    Trusted by Content Creators Worldwide 🌍
  </h2>

  <p className="mt-4 text-gray-400">
    Here's what creators say about CreatorAI.
  </p>
<div className="mt-8 flex flex-wrap justify-center gap-6 text-gray-400">

  <span>⭐⭐⭐⭐⭐ 4.7/5 Rating</span>

  <span>👥 Growing Creator Community</span>

  <span>🚀 AI Powered</span>

</div>

</div>

      <div className="grid gap-8 md:grid-cols-3">

        {testimonials.map((item, index) => (

          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{
  y: -10,
  scale: 1.03,
}}
className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-500/20"          >

            <div className="mb-4 text-yellow-400 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="leading-7 text-gray-300">
              "{item.text}"
            </p>

            <div className="mt-8 flex items-center gap-4">

  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl">
    {item.avatar}
  </div>

  <div>

    <h3 className="font-bold text-white">
      {item.name}
    </h3>

    <p className="text-sm text-gray-400">
      {item.role}
    </p>

  </div>

</div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}