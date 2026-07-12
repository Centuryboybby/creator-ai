"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import FavoritesHeader from "@/components/dashboard/FavoritesHeader";
import FavoritesCard from "@/components/dashboard/FavoritesCard";
import FavoritesEmptyState from "@/components/dashboard/FavoritesEmptyState";
import FavoritesLoadingSkeleton from "@/components/dashboard/FavoritesLoadingSkeleton";

type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

type SortOption = "newest" | "oldest" | "alphabetical";
type FilterType = "all" | "caption" | "hook" | "script" | "title" | "hashtag" | "description";

export default function FavoritesPage() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    filterAndSortItems();
  }, [items, searchQuery, filterType, sortBy]);

  async function loadFavorites() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("project_items")
        .select("*")
        .eq("favorite", true)
        .order("created_at", { ascending: false });

      if (error) {
        toast.error("Failed to load favorites");
        console.error("Supabase error:", error);
        setItems([]);
      } else {
        setItems(data || []);
      }
    } catch (error) {
      toast.error("An error occurred");
      console.error("Error:", error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  function filterAndSortItems() {
    let result = [...items];

    // Apply type filter
    if (filterType !== "all") {
      result = result.filter(
        (item) => item.type.toLowerCase() === filterType.toLowerCase()
      );
    }

    // Apply search query
    if (searchQuery) {
      result = result.filter((item) =>
        item.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
        break;
      case "alphabetical":
        result.sort((a, b) => a.content.localeCompare(b.content));
        break;
    }

    // Pinned items first
    result.sort((a, b) => {
      if (a.pinned === b.pinned) return 0;
      return a.pinned ? -1 : 1;
    });

    setFilteredItems(result);
  }

  async function handlePin(item: ProjectItem) {
    try {
      const { error } = await supabase
        .from("project_items")
        .update({ pinned: !item.pinned })
        .eq("id", item.id);

      if (error) {
        toast.error("Failed to update pin");
        return;
      }

      const updatedItems = items.map((i) =>
        i.id === item.id ? { ...i, pinned: !i.pinned } : i
      );
      setItems(updatedItems);
      toast.success(item.pinned ? "Unpinned" : "Pinned!");
    } catch (error) {
      toast.error("An error occurred");
    }
  }

  async function handleFavorite(item: ProjectItem) {
    try {
      const { error } = await supabase
        .from("project_items")
        .update({ favorite: false })
        .eq("id", item.id);

      if (error) {
        toast.error("Failed to remove favorite");
        return;
      }

      const updatedItems = items.filter((i) => i.id !== item.id);
      setItems(updatedItems);
      toast.success("Removed from favorites");
    } catch (error) {
      toast.error("An error occurred");
    }
  }

  async function handleCopy(content: string) {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      const { error } = await supabase
        .from("project_items")
        .delete()
        .eq("id", id);

      if (error) {
        toast.error("Failed to delete");
        return;
      }

      const updatedItems = items.filter((i) => i.id !== id);
      setItems(updatedItems);
      toast.success("Deleted successfully");
    } catch (error) {
      toast.error("An error occurred");
    }
  }

  if (loading) {
    return <FavoritesLoadingSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">⭐ Favorites</h1>
        <p className="mt-2 text-gray-400">
          Your saved and pinned AI-generated content
        </p>
      </div>

      {/* Search and Filters */}
      <FavoritesHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterType={filterType}
        onFilterChange={setFilterType}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Content */}
      {filteredItems.length === 0 ? (
        <FavoritesEmptyState />
      ) : (
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <FavoritesCard
                key={item.id}
                item={item}
                index={index}
                onCopy={handleCopy}
                onPin={handlePin}
                onFavorite={handleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Results count */}
      {filteredItems.length > 0 && (
        <div className="text-center text-sm text-gray-400">
          Showing {filteredItems.length} of {items.length} favorites
        </div>
      )}
    </motion.div>
  );
}
