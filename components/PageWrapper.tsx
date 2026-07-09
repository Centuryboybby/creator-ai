"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
};

export default function PageWrapper({ children }: Props) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative min-h-screen overflow-hidden bg-[#0b1120] text-white px-6 py-10 md:px-10"
    >
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

<div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />
      <div className="relative z-10">
  {children}
</div>
    </motion.main>
  );
}