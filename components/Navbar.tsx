"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Moon, SunMedium, Menu, X } from "lucide-react";


export default function Navbar() {

const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
  document.documentElement.classList.add("theme-dark");
  document.documentElement.classList.remove("theme-light");
}, []);
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 px-4"
    >
      <nav className="mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-2xl border border-[var(--border)] bg-[rgba(15,23,42,0.42)]/90 px-8 py-4 backdrop-blur-2xl shadow-xl shadow-[rgba(15,23,42,0.45)]">

        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-black tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            🚀 CreatorAI
          </span>
        </Link>

        {/* Links */}

        <div className="hidden items-center gap-8 md:flex">

          <Link
            href="#features"
            className="text-gray-300 transition hover:text-blue-400"
          >
            Features
          </Link>

          <Link
            href="#pricing"
            className="text-gray-300 transition hover:text-blue-400"
          >
            Pricing
          </Link>

          <Link
            href="/dashboard"
            className="text-gray-300 transition hover:text-blue-400"
          >
            Dashboard
          </Link>

        </div>

        {/* Buttons */}

        <div className="flex items-center gap-3">
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="rounded-xl border border-[var(--border)] p-2 md:hidden"
  >
    {menuOpen ? (
      <X className="h-6 w-6" />
    ) : (
      <Menu className="h-6 w-6" />
    )}
  </button>

          <Link
            href="/login"
            className="hidden rounded-xl border border-[var(--border)] px-5 py-2 text-[var(--foreground)] transition hover:border-blue-500 hover:text-blue-400 md:block"
            >
            Login
          </Link>

          <Link
            href="/signup"
            className="hidden rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-2 font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 md:block"
            >
            Sign Up
          </Link>
        </div>

      </nav>
      {menuOpen && (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="mx-auto mt-3 flex max-w-7xl flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 backdrop-blur-2xl md:hidden"
  >
    <Link
      href="#features"
      onClick={() => setMenuOpen(false)}
    >
      Features
    </Link>

    <Link
      href="#pricing"
      onClick={() => setMenuOpen(false)}
    >
      Pricing
    </Link>

    <Link
      href="/dashboard"
      onClick={() => setMenuOpen(false)}
    >
      Dashboard
    </Link>

    <Link
      href="/login"
      onClick={() => setMenuOpen(false)}
    >
      Login
    </Link>

    <Link
      href="/signup"
      onClick={() => setMenuOpen(false)}
      className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-3 text-center font-bold"
    >
      Sign Up
    </Link>
  </motion.div>
)}
    </motion.header>
  );
}