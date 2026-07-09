"use client";

import Link from "next/link";

type Props = {
  icon: string;
  title: string;
  description: string;
  href: string;

  favorite?: boolean;
  onFavorite?: () => void;
};

export default function ToolCard({
  icon,
  title,
  description,
  href,
  favorite = false,
  onFavorite,
}: Props) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
    >
      <div className="flex items-center justify-between">

  <div className="text-5xl">
    {icon}
  </div>

  <button
    onClick={(e) => {
      e.preventDefault();
      onFavorite?.();
    }}
    className="text-3xl transition hover:scale-125"
  >
    {favorite ? "⭐" : "☆"}
  </button>

</div>

      <h3 className="mt-5 text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-3 text-gray-400">
        {description}
      </p>

      <div className="mt-6 text-blue-400 transition group-hover:translate-x-2">
        Open →
      </div>
    </Link>
  );
}