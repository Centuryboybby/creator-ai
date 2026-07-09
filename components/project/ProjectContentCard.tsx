type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

import { TypeAnimation } from "react-type-animation";

type Props = {
  item: ProjectItem;
  onCopy: (text: string) => void;
  onPin: (item: ProjectItem) => void;
  onFavorite: (item: ProjectItem) => void;
  onEdit: (item: ProjectItem) => void;
  onDelete: (id: string) => void;
};

export default function ProjectContentCard({
  item,
  onCopy,
  onPin,
  onFavorite,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500/40">

      <div className="mb-4 flex items-center justify-between">

        <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-semibold text-blue-400">
          {item.type.toUpperCase()}
        </span>

        <div className="flex gap-2">

          {item.pinned && (
            <span>📌</span>
          )}

          {item.favorite && (
            <span>⭐</span>
          )}

        </div>

      </div>

      <div className="overflow-hidden break-words whitespace-pre-wrap">
  <TypeAnimation
    sequence={[item.content]}
    speed={95}
    cursor={false}
    repeat={0}
  />
</div>

      <div className="mt-6 flex flex-wrap gap-3">

        <button
          onClick={() => onPin(item)}
          className="rounded-xl bg-gray-700 px-4 py-2 hover:bg-gray-600"
        >
          {item.pinned ? "📌 Pinned" : "📍 Pin"}
        </button>

        <button
          onClick={() => onFavorite(item)}
          className="rounded-xl bg-gray-700 px-4 py-2 hover:bg-gray-600"
        >
          {item.favorite ? "⭐ Favorited" : "☆ Favorite"}
        </button>

        <button
          onClick={() => onCopy(item.content)}
          className="rounded-xl bg-blue-600 px-4 py-2 hover:bg-blue-700"
        >
          📋 Copy
        </button>

        <button
          onClick={() => onEdit(item)}
          className="rounded-xl bg-yellow-600 px-4 py-2 hover:bg-yellow-700"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onDelete(item.id)}
          className="rounded-xl bg-red-600 px-4 py-2 hover:bg-red-700"
        >
          🗑 Delete
        </button>

      </div>

    </div>
  );
}