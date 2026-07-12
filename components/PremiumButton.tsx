"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
  variant?: "blue" | "purple" | "green" | "red";
};

export default function PremiumButton({
  children,
  onClick,
  loading = false,
  disabled = false,
  variant = "blue",
}: Props) {
  const [internalLoading, setInternalLoading] = useState(false);

  const colors = {
    blue: "from-blue-500 via-indigo-500 to-purple-600",
    purple: "from-purple-500 via-fuchsia-500 to-pink-500",
    green: "from-green-500 via-emerald-500 to-teal-500",
    red: "from-red-500 via-orange-500 to-pink-500",
  };

  const isLoading = loading || internalLoading;

  const handleClick = async () => {
    if (!onClick || disabled || isLoading) {
      return;
    }

    setInternalLoading(true);

    try {
      await onClick();
    } finally {
      setInternalLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r ${colors[variant]} px-8 py-4 font-bold text-white shadow-lg backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_60px_rgba(59,130,246,0.35)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          {loading ? "Generating..." : "Processing..."}
        </>
      ) : (
        children
      )}
    </button>
  );
}