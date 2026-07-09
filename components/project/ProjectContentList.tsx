import { useState } from "react";
import ProjectContentCard from "./ProjectContentCard";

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
  items: ProjectItem[];
  activeTab: string;
  onCopy: (text: string) => void;
  onPin: (item: ProjectItem) => void;
  onFavorite: (item: ProjectItem) => void;
  onEdit: (item: ProjectItem) => void;
  onDelete: (id: string) => void;
};

export default function ProjectContentList({
  items,
  activeTab,
  onCopy,
  onPin,
  onFavorite,
  onEdit,
  onDelete,
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const filteredItems = items
    .filter((item) => {
      const matchesTab =
        activeTab === "all" || item.type === activeTab;

      const matchesSearch = item.content
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        filter === "all" || item.type === filter;

      return matchesTab && matchesSearch && matchesType;
    })
    .sort((a, b) => {
    if (sortBy === "favorites") {
      return Number(b.favorite) - Number(a.favorite);
    }

    if (sortBy === "pinned") {
      return Number(b.pinned) - Number(a.pinned);
    }

    if (sortBy === "oldest") {
      return (
        new Date(a.created_at).getTime() -
        new Date(b.created_at).getTime()
      );
    }

    return (
      new Date(b.created_at).getTime() -
      new Date(a.created_at).getTime()
    );
  });

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-16 text-center">
        <div className="mb-6 text-6xl">✨</div>

        <h2 className="text-3xl font-bold">
          Nothing here yet
        </h2>

        <p className="mt-3 text-gray-400">
          Generate your first AI content using the workspace above.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Search
          </label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search AI content..."
            className="w-full rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
          />
        </div>

        <div className="min-w-0 basis-64">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Filter by type
          </label>
          <select
            id="typeFilter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
          >
            <option value="all">All</option>
            <option value="caption">Caption</option>
            <option value="hook">Hook</option>
            <option value="title">Title</option>
            <option value="script">Script</option>
            <option value="description">Description</option>
            <option value="hashtag">Hashtag</option>
          </select>
        </div>

        <div className="min-w-0 basis-64">
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Sort by
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#161b22] px-4 py-3 text-white"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="favorites">Favorites</option>
            <option value="pinned">Pinned</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-12 text-center">
            <h2 className="text-2xl font-bold">
              No content found
            </h2>

            <p className="mt-3 text-gray-400">
              Generate your first AI content or change your search/filter.
            </p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <ProjectContentCard
              key={item.id}
              item={item}
              onCopy={onCopy}
              onPin={onPin}
              onFavorite={onFavorite}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}