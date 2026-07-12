"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Zap } from "lucide-react";
import toast from "react-hot-toast";
import { openRazorpayCheckout } from "@/lib/razorpay";

const PREMIUM_AMOUNT = 19900;

export default function SettingsSubscription() {
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = async () => {
    setIsUpgrading(true);

    try {
      await openRazorpayCheckout(PREMIUM_AMOUNT);
      toast.success("Premium Activated 🎉");
    } catch {
      toast.error("Payment failed");
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <CreditCard size={24} />
          Subscription
        </h2>
      </div>

      {/* Current Plan */}
      <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Current Plan</p>
            <h3 className="mt-2 flex items-center gap-2 text-2xl font-bold">
              <Zap size={24} className="text-yellow-400" />
              Free Plan
            </h3>
            <p className="mt-2 text-gray-400">
              Unlimited AI generations with basic features
            </p>
          </div>
        </div>

        {/* Plan Features */}
        <div className="mt-6 space-y-2 border-t border-white/10 pt-6">
          <p className="text-sm font-semibold text-gray-300">Included:</p>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span> Unlimited AI Generations
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span> All AI Tools
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span> Project Management
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span> Favorites & Pinning
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-600">✗</span> Priority Support
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gray-600">✗</span> Advanced Analytics
            </li>
          </ul>
        </div>
      </div>

      {/* Upgrade CTA */}
      <div className="space-y-4">
        <motion.button
          whileHover={isUpgrading ? undefined : { scale: 1.02 }}
          whileTap={isUpgrading ? undefined : { scale: 0.98 }}
          onClick={handleUpgrade}
          disabled={isUpgrading}
          className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4 font-bold text-white shadow-lg shadow-purple-500/30 transition hover:shadow-xl hover:shadow-purple-500/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isUpgrading ? "⏳ Processing..." : "🚀 Upgrade to Premium"}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          Manage Subscription
        </motion.button>
      </div>

      {/* Premium Benefits */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-semibold text-gray-300">✨ Premium Benefits:</p>
        <ul className="mt-3 space-y-2 text-sm text-gray-400">
          <li className="flex items-center gap-2">
            <span className="text-purple-400">★</span> Bulk Downloads
          </li>
          <li className="flex items-center gap-2">
            <span className="text-purple-400">★</span> Advanced Analytics
          </li>
          <li className="flex items-center gap-2">
            <span className="text-purple-400">★</span> Priority Support
          </li>
          <li className="flex items-center gap-2">
            <span className="text-purple-400">★</span> API Access
          </li>
        </ul>
      </div>

      {/* Billing Info */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
        <p className="text-sm text-gray-400">
          Need help? <span className="text-blue-400 cursor-pointer hover:underline">Contact support</span>
        </p>
      </div>
    </motion.div>
  );
}
