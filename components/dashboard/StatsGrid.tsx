"use client";

import StatsCard from "@/components/StatsCard";
import { motion } from "framer-motion";

type Props = {
  captions: number;
  favorites: number;
};
export default function StatsGrid({
  captions,
  favorites,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="grid gap-6 md:grid-cols-4"
    >
      <StatsCard
  title="Favorites"
  value={favorites}
  icon="⭐"
/>

      <StatsCard
        title="AI Tools"
        value={6}
        icon="🤖"
      />

      <StatsCard
        title="Favorites"
        value={0}
        icon="⭐"
      />

      <StatsCard
        title="Status"
        value={1}
        icon="🚀"
      />
    </motion.div>
  );
}