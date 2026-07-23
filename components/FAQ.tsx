"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What is CreatorAI?",
    answer:
      "CreatorAI is an all-in-one AI platform that helps creators generate captions, titles, hooks, hashtags, descriptions and much more.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. You can start with a free plan and upgrade whenever you need more generations and premium features.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "Instagram, YouTube, TikTok, Facebook, X, LinkedIn and more.",
  },
  {
    question: "Will more AI tools be added?",
    answer:
      "Absolutely. CreatorAI is continuously growing with new tools and improvements.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <div className="mb-4 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
  ❓ FAQ
</div>
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-black">
          Questions? We've Got Answers 💬
        </h2>

        <p className="mt-4 text-gray-400">
Everything you need to know before getting started with CreatorAI.        </p>
      </div>

      <div className="space-y-5">
        {faqs.map((faq, index) => (
          <motion.div
            key={faq.question}
            whileHover={{
  y: -3,
  scale: 1.01,
}}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all hover:border-blue-400/30 hover:shadow-xl hover:shadow-blue-500/20"
          >
            <button
              onClick={() =>
                setOpen(open === index ? null : index)
              }
              className="flex w-full items-center justify-between p-6 text-left"
            >
              <span className="text-lg font-semibold">
                {faq.question}
              </span>

              <motion.div
                animate={{
                  rotate: open === index ? 180 : 0,
                }}
              >
                <ChevronDown />
              </motion.div>
            </button>

            {open === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="px-6 pb-6 text-gray-400"
              >
                {faq.answer}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}