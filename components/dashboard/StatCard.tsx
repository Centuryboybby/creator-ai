"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <p className="text-gray-400">{title}</p>
        {icon}
      </div>

      <h2 className="mt-3 text-4xl font-black">
        {value}
      </h2>

      {subtitle && (
        <p className="mt-3 text-sm text-gray-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}