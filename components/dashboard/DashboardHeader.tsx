"use client";

import { motion } from "framer-motion";

type Props = {
  email: string;
  onLogout: () => void;
};

export default function DashboardHeader({
  email,
  onLogout,
}: Props) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning ☀️"
      : hour < 18
      ? "Good Afternoon 🌤️"
      : "Good Evening 🌙";

  return (
    <motion.div
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12 flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-gradient-to-r from-[#111827] to-[#1f2937] p-8 shadow-xl md:flex-row md:items-center"
    >
      <div>
        <p className="text-lg text-blue-400 font-medium">
          {greeting}
        </p>

        <h1 className="mt-2 text-5xl font-black">
          Welcome back 👋
        </h1>

        <p className="mt-3 text-gray-400">
          {email}
        </p>

        <p className="mt-5 text-gray-500">
          Let's build something amazing today.
        </p>
      </div>

      <button
        onClick={onLogout}
        className="rounded-2xl bg-red-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-red-500"
      >
        🚪 Logout
      </button>
    </motion.div>
  );
}