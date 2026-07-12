"use client";

import { motion } from "framer-motion";
import { Copy, Pin, Trash2, Star } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

type Props = {
  item: ProjectItem;
  index: number;
  onCopy: (text: string) => void;
  onPin: (item: ProjectItem) => void;
  onFavorite: (item: ProjectItem) => void;
  onDelete: (id: string) => void;
};

const typeColors: Record<string, { bg: string; text: string; icon: string }> =
  {
    caption: { bg: "bg-pink-500/20", text: "text-pink-400", icon: "✨" },
    hook: { bg: "bg-purple-500/20", text: "text-purple-400", icon: "🎣" },
    script: { bg: "bg-cyan-500/20", text: "text-cyan-400", icon: "📝" },
    title: { bg: "bg-yellow-500/20", text: "text-yellow-400", icon: "🎬" },
    hashtag: { bg: "bg-green-500/20", text: "text-green-400", icon: "#️⃣" },
    description: { bg: "bg-orange-500/20", text: "text-orange-400", icon: "📄" },
  };

export default function FavoritesCard({
  item,
  index,
  onCopy,
  onPin,
  onFavorite,
  onDelete,
}: Props) {
  const colors = typeColors[item.type.toLowerCase()] || typeColors.caption;
  const createdDate = new Date(item.created_at);
  const formattedDate = createdDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: createdDate.getFullYear() !== new Date().getFullYear() ? "2-digit" : undefined,
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-2xl hover:shadow-black/20"
    >
      {/* Header */}
      <div className="flex items-start justify-between border-b border-white/5 p-4 md:p-6">
        <div className="flex items-start gap-3">
          <div className={`rounded-lg ${colors.bg} px-3 py-1.5 text-sm font-semibold ${colors.text}`}>
            <span className="mr-1">{colors.icon}</span>
            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
          </div>
        </div>
        <div className="flex gap-1">
          {item.pinned && (
            <motion.div
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              className="text-lg"
            >
              📌
            </motion.div>
          )}
          {item.favorite && (
            <motion.div
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              className="text-lg"
            >
              ⭐
            </motion.div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-4 md:p-6">
        <div className="overflow-hidden rounded-xl bg-black/20 p-3 md:p-4">
          <div className="max-h-32 overflow-y-auto">
            <TypeAnimation
              sequence={[item.content]}
              speed={95}
              cursor={false}
              repeat={0}
              className="text-sm leading-relaxed text-gray-300 md:text-base"
            />
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>📅 {formattedDate}</span>
          <span className="rounded-full bg-white/5 px-2 py-1">
            ID: {item.id.slice(0, 8)}...
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-white/5 p-4 md:p-6">
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCopy(item.content)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Copy size={16} />
            <span className="hidden sm:inline">Copy</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPin(item)}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
              item.pinned
                ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            <Pin size={16} />
            <span className="hidden sm:inline">{item.pinned ? "Pinned" : "Pin"}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onFavorite(item)}
            className="flex items-center gap-2 rounded-xl bg-red-500/20 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/30"
          >
            <Star size={16} />
            <span className="hidden sm:inline">Unfave</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(item.id)}
            className="ml-auto flex items-center gap-2 rounded-xl bg-red-600/20 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-600/30"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Delete</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
