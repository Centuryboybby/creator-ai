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
            The complete AI workspace for creators, marketers and businesses.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-gray-400">

          <Link href="/privacy" className="hover:text-white transition">
  Privacy
</Link>

<Link href="/terms" className="hover:text-white transition">
  Terms
</Link>

<Link href="/refund" className="hover:text-white transition">
  Refund
</Link>

<Link href="/support" className="hover:text-white transition">
  Support
</Link>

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
        © {new Date().getFullYear()} CreatorAI. All rights reserved.
        
        <p className="mt-2 text-xs text-gray-600">
  Version 1.0.0
</p>
      </div>
    </footer>
  );
}