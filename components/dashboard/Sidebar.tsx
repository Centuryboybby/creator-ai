"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Dashboard", href: "/dashboard", icon: "🏠" },
  { name: "Caption", href: "/tools/caption-generator", icon: "✨" },
  { name: "Description", href: "/tools/description-generator", icon: "📄" },
  { name: "Title", href: "/tools/title-generator", icon: "🎬" },
  { name: "Video Ideas", href: "/tools/video-idea-generator", icon: "🎥" },
  { name: "Hook", href: "/tools/hook-generator", icon: "🎣" },
  { name: "Script", href: "/tools/script-generator", icon: "📝" },
  { name: "Hashtag", href: "/tools/hashtag-generator", icon: "#️⃣" },
  

  // Divider
  { name: "Favorites", href: "/favorites", icon: "⭐" },

  { name: "Settings", href: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full md:w-72">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1220] px-4 py-4 text-white md:hidden">
        <span className="text-lg font-bold">🚀 CreatorAI</span>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-white/10 px-3 py-2 text-sm transition hover:bg-white/5"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="space-y-2 border-b border-white/10 bg-[#0b1220] px-4 py-4 md:hidden">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 ${
                  active
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{link.icon}</span>
                {link.name}
              </Link>
            );
          })}
        </div>
      )}

      <aside className="hidden h-full min-h-screen border-r border-white/10 bg-[#0b1220] p-6 md:block">

        <h1 className="mb-10 text-3xl font-black">
          🚀 CreatorAI
        </h1>

        <nav className="space-y-3">

        {links.map((link) => {

          const active = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`
                flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300
                ${
                  active
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }
              `}
            >
              <span>{link.icon}</span>
              {link.name}
            </Link>
          );

        })}

      </nav>

    </aside>
  </div>
  );
}