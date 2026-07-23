"use client";

import { motion } from "framer-motion";

export default function ProductivityCard() {
  const productivity = 92;
  const weeklyGoal = 23;
  const maxGoal = 30;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <h2 className="text-3xl font-black">
        🔥 Productivity
      </h2>

      <p className="mt-2 text-gray-400">
        Your CreatorAI performance this week.
      </p>

      {/* Productivity */}

      <div className="mt-8">

        <div className="flex justify-between">

          <span>AI Productivity Score</span>

          <span className="font-bold">
            {productivity}%
          </span>

        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${productivity}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          />

        </div>

      </div>

      {/* Weekly Goal */}

      <div className="mt-8">

        <div className="flex justify-between">

          <span>Weekly Goal</span>

          <span className="font-bold">
            {weeklyGoal}/{maxGoal}
          </span>

        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${(weeklyGoal / maxGoal) * 100}%`,
            }}
            transition={{ duration: 1.2 }}
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
          />

        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-blue-500/10 p-5">

        🏆 You're ahead of 81% of CreatorAI users.

      </div>

    </motion.div>
  );
}