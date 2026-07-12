"use client";

import { motion } from "framer-motion";

export default function FavoritesLoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header Skeleton */}
      <div>
        <div className="h-10 w-48 animate-pulse rounded-xl bg-white/10" />
        <div className="mt-2 h-4 w-72 animate-pulse rounded-lg bg-white/5" />
      </div>

      {/* Search and Filters Skeleton */}
      <div className="space-y-4">
        <div className="h-10 w-full animate-pulse rounded-2xl bg-white/10" />
        <div className="flex gap-2 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-10 w-24 animate-pulse rounded-full bg-white/10"
            />
          ))}
        </div>
      </div>

      {/* Cards Skeleton */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="h-8 w-24 animate-pulse rounded-lg bg-white/10" />
              <div className="h-6 w-6 animate-pulse rounded bg-white/10" />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-white/10" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-white/10" />
            </div>

            {/* Meta */}
            <div className="h-4 w-32 animate-pulse rounded bg-white/10" />

            {/* Actions */}
            <div className="flex gap-2">
              <div className="h-8 w-16 animate-pulse rounded-lg bg-white/10" />
              <div className="h-8 w-16 animate-pulse rounded-lg bg-white/10" />
              <div className="h-8 w-16 animate-pulse rounded-lg bg-white/10" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
