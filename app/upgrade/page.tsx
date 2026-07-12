"use client";

import { useRouter } from "next/navigation";
import { openRazorpayCheckout } from "@/lib/razorpay";

export default function UpgradePage() {
  const router = useRouter();

  async function handleUpgrade() {
    try {
      await openRazorpayCheckout(19900); // ₹199 in paise
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <main className="min-h-screen bg-[#0d1117] flex items-center justify-center px-6">
      <div className="max-w-2xl w-full rounded-3xl border border-gray-800 bg-[#161b22] p-10 shadow-2xl">

        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Unlock CreatorAI Premium
        </h1>

        <p className="text-center text-gray-400 mt-4 text-lg">
          Create unlimited AI content without restrictions.
        </p>

        <div className="mt-10 space-y-4">

          <Feature text="Unlimited AI Generations" />
          <Feature text="Unlimited Titles" />
          <Feature text="Unlimited Scripts" />
          <Feature text="Unlimited Captions" />
          <Feature text="Unlimited Hashtags" />
          <Feature text="Unlimited Projects" />
          <Feature text="Faster AI Responses" />
          <Feature text="Future Premium Features" />

        </div>

        <div className="mt-10 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">

          <p className="text-lg text-white/80">
            Premium Plan
          </p>

          <h2 className="text-5xl font-black mt-2">
            ₹199
          </h2>

          <p className="text-white/80">
            per-month
          </p>

          <button
            onClick={handleUpgrade}
            className="mt-8 w-full rounded-xl bg-white py-4 text-lg font-bold text-black hover:scale-105 transition"
          >
            Upgrade Now 🚀
          </button>

          <button
            onClick={() => router.push("/dashboard")}
            className="mt-4 w-full rounded-xl border border-white/30 py-3 text-white"
          >
            Maybe Later
          </button>

        </div>

        <div className="mt-8 flex justify-center gap-6 text-sm text-gray-400">

          <span>🔒 Secure Payment</span>

          <span>⚡ Instant Access</span>

          <span>💎 Premium</span>

        </div>

      </div>
    </main>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-lg">
      <span className="text-green-400">✔</span>
      <span>{text}</span>
    </div>
  );
}