"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex",
    role: "YouTube Creator",
    text: "CreatorAI saves me hours every week. The captions and hooks are incredible.",
  },
  {
    name: "Sarah",
    role: "Instagram Creator",
    text: "My engagement improved after using the AI captions and hashtags.",
  },
  {
    name: "Michael",
    role: "Content Marketer",
    text: "Everything I need for content creation is finally in one place.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-16 text-center">

        <h2 className="text-4xl font-black">
          Loved by Creators ❤️
        </h2>

        <p className="mt-4 text-gray-400">
          Here's what creators say about CreatorAI.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-3">

        {testimonials.map((item, index) => (

          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >

            <div className="mb-4 text-yellow-400 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="leading-7 text-gray-300">
              "{item.text}"
            </p>

            <div className="mt-6">

              <h3 className="font-bold">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500">
                {item.role}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}