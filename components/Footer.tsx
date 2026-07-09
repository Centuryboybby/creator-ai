"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

        <div>
          <h2 className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-2xl font-black text-transparent">
            CreatorAI
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            AI tools built for modern content creators.
          </p>
        </div>

        <div className="flex gap-8 text-gray-400">

          <Link href="/" className="hover:text-white transition">
            Home
          </Link>

          <Link href="/dashboard" className="hover:text-white transition">
            Dashboard
          </Link>

          <Link href="/login" className="hover:text-white transition">
            Login
          </Link>

        </div>

      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} CreatorAI. Built with ❤️ by Raju.
      </div>
    </footer>
  );
}