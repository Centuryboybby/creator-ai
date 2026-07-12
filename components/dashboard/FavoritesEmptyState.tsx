"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FavoritesEmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-gradient-to-br from-white/5 to-white/[0.02] px-6 py-20 text-center md:py-32"
    >
      {/* Icon */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mb-6 text-6xl md:text-8xl"
      >
        ⭐
      </motion.div>

      {/* Title */}
      <h2 className="text-2xl font-bold md:text-3xl">
        No favorites yet
      </h2>

      {/* Subtitle */}
      <p className="mt-2 text-gray-400 md:text-lg">
        Favorite your AI content to quickly access it here.
      </p>

      {/* Description */}
      <p className="mt-4 max-w-sm text-sm text-gray-500">
        Start creating AI content using our tools and mark your favorite results
        to build your personal content library.
      </p>

      {/* CTA Button */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8"
      >
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-xl hover:shadow-blue-500/40"
        >
          🚀 Create Content
        </Link>
      </motion.div>

      {/* Tip */}
      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-gray-300">
        <p className="font-semibold">💡 Tip:</p>
        <p className="mt-2">
          Use our AI tools to generate captions, titles, hooks, scripts, and more. Then
          click the star icon to save your favorites!
        </p>
      </div>
    </motion.div>
  );
}
