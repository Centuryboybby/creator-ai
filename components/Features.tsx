"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Hash,
  Lightbulb,
  Type,
  PenSquare,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: PenSquare,
    title: "AI Caption Generator",
    description: "Generate engaging captions for every platform in seconds.",
  },
  {
    icon: Type,
    title: "AI Title Generator",
    description: "Create clickable titles that increase views.",
  },
  {
    icon: Hash,
    title: "Hashtag Generator",
    description: "Find trending hashtags instantly.",
  },
  {
    icon: Sparkles,
    title: "Hook Generator",
    description: "Grab attention within the first three seconds.",
  },
  {
    icon: Lightbulb,
    title: "Content Ideas",
    description: "Never run out of viral content ideas again.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description: "Every tool is designed to help creators grow faster.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <div className="mb-4 inline-flex rounded-full border border-blue-500/20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 px-4 py-2 text-sm text-blue-300">
  ✨ CreatorAI Features
</div>
        <h2 className="text-4xl font-black">
          Everything You Need to Create Viral Content 🚀
        </h2>

        <p className="mt-4 text-gray-400">
          Generate captions, titles, hooks, hashtags and content ideas in seconds using AI.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
                duration: 0.4,
              }}
              viewport={{ once: true }}
              whileHover={{
                 y: -10,
                 scale: 1.03,
                rotateX: 2,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-blue-400/30
                hover:shadow-xl
                hover:shadow-blue-500/20
              "
            >
              <div className="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-4">
                <Icon className="h-8 w-8 text-blue-400" />
              </div>

              <h3 className="text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}