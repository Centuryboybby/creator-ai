"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Moon, SunMedium } from "lucide-react";

const themes = {
  dark: {
    label: "Dark",
    icon: Moon,
  },
  light: {
    label: "Light",
    icon: SunMedium,
  },
};

export default function Navbar() {
  const [theme, setTheme] = useState<keyof typeof themes>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("creatorai-theme") as keyof typeof themes | null;
    const initialTheme =
      storedTheme ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

    setTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.classList.toggle("theme-light", theme === "light");
    document.documentElement.classList.toggle("theme-dark", theme === "dark");
    window.localStorage.setItem("creatorai-theme", theme);
  }, [theme, mounted]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  const ThemeIcon = themes[theme].icon;

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50"
    >
      <nav className="mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-2xl border border-[var(--border)] bg-[rgba(15,23,42,0.42)]/90 px-8 py-4 backdrop-blur-2xl shadow-xl shadow-[rgba(15,23,42,0.45)]">

        {/* Logo */}

        <Link
          href="/"
          className="text-2xl font-black tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            CreatorAI
          </span>
        </Link>

        {/* Links */}

        <div className="hidden items-center gap-8 md:flex">

          <Link
            href="#features"
            className="text-gray-300 transition hover:text-white"
          >
            Features
          </Link>

          <Link
            href="#pricing"
            className="text-gray-300 transition hover:text-white"
          >
            Pricing
          </Link>

          <Link
            href="/dashboard"
            className="text-gray-300 transition hover:text-white"
          >
            Dashboard
          </Link>

        </div>

        {/* Buttons */}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.08)] text-[var(--foreground)] transition hover:bg-[rgba(255,255,255,0.16)]"
            aria-label="Toggle theme"
          >
            <ThemeIcon className="h-5 w-5" />
          </button>

          <Link
            href="/login"
            className="rounded-xl border border-[var(--border)] px-5 py-2 text-[var(--foreground)] transition hover:border-blue-500 hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-6 py-2 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Get Started
          </Link>
        </div>

      </nav>
    </motion.header>
  );
}