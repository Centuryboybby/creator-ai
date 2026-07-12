"use client";

import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import StatsCard from "@/components/StatsCard";

type Stats = {
  projects: number;
  generations: number;
  favorites: number;
  pinned: number;
};

type Props = {
  stats: Stats;
};

export default function SettingsStats({ stats }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <BarChart3 size={24} />
          Account Statistics
        </h2>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatsCard
          title="Projects"
          value={stats.projects}
          icon="📁"
        />
        <StatsCard
          title="Generations"
          value={stats.generations}
          icon="🤖"
        />
        <StatsCard
          title="Favorites"
          value={stats.favorites}
          icon="⭐"
        />
        <StatsCard
          title="Pinned"
          value={stats.pinned}
          icon="📌"
        />
      </div>

      {/* Info */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-gray-400">
          📊 These statistics are updated in real-time as you create and manage
          your AI content.
        </p>
      </div>
    </motion.div>
  );
}
