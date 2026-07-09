"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

type Props = {
  title: string;
  value: number;
  icon: string;
};

export default function StatsCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-6
        shadow-xl
        transition-all
      "
    >
      <div className="text-4xl">{icon}</div>

      <p className="mt-4 text-gray-400">
        {title}
      </p>

      <h2 className="mt-2 text-4xl font-bold">
        <CountUp end={value} duration={1.5} />
      </h2>
    </motion.div>
  );
}