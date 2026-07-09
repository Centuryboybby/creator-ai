"use client";

import Link from "next/link";

type Favorite = {
  tool_name: string;
};

type Props = {
  favorites: Favorite[];
};

export default function FavoriteTools({ favorites }: Props) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-3xl font-bold">
        ⭐ Favorite Tools
      </h2>

      {favorites.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-700 p-8 text-center text-gray-400">
          No favorite tools yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((tool) => (
            <Link
              key={tool.tool_name}
              href={`/tools/${tool.tool_name.toLowerCase()}-generator`}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/20"
            >
              <div className="text-2xl">⭐</div>

              <h3 className="mt-3 text-xl font-bold">
                {tool.tool_name}
              </h3>

              <p className="mt-2 text-gray-400">
                Open Generator →
              </p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}