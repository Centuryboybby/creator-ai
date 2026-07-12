"use client";

import { motion } from "framer-motion";

export default function SettingsLoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header Skeleton */}
      <div>
        <div className="h-10 w-48 animate-pulse rounded-xl bg-white/10" />
        <div className="mt-2 h-4 w-80 animate-pulse rounded-lg bg-white/5" />
      </div>

      {/* Profile Section Skeleton */}
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
        >
          {/* Header */}
          <div className="h-8 w-32 animate-pulse rounded-lg bg-white/10" />

          {/* Content */}
          <div className="space-y-3">
            <div className="h-10 w-full animate-pulse rounded-xl bg-white/10" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-white/10" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-white/10" />
          </div>

          {/* Button */}
          <div className="h-10 w-full animate-pulse rounded-xl bg-white/10" />
        </motion.div>
      ))}
    </motion.div>
  );
}
