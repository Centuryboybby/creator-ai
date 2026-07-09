"use client";
import ToolCard from "./ToolCard";
import { motion } from "framer-motion";
import useFavorites from "@/hooks/useFavorites";

const tools = [
  {
    name: "Caption",
    icon: "✨",
    href: "/tools/caption-generator",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Title",
    icon: "🎬",
    href: "/tools/title-generator",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Hook",
    icon: "🎣",
    href: "/tools/hook-generator",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Script",
    icon: "📝",
    href: "/tools/script-generator",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Hashtag",
    icon: "#️⃣",
    href: "/tools/hashtag-generator",
    color: "from-yellow-500 to-orange-500",
  },
  {
    name: "Description",
    icon: "📄",
    href: "/tools/description-generator",
    color: "from-indigo-500 to-violet-500",
  },
];

export default function QuickActions() {

  const { favorites, toggleFavorite } = useFavorites();

  return (
    <section className="mt-14">
      <h2 className="mb-6 text-3xl font-bold">
        ⚡ Quick Actions 
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <ToolCard
  icon={tool.icon}
  title={tool.name}
  description={`Open AI ${tool.name} Generator`}
  href={tool.href}
  favorite={favorites.includes(tool.name)}
  onFavorite={() => toggleFavorite(tool.name)}
/>
          </motion.div>
        ))}
      </div>
    </section>
  );
}