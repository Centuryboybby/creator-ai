"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

type FilterType = "all" | "caption" | "hook" | "script" | "title" | "hashtag" | "description";
type SortOption = "newest" | "oldest" | "alphabetical";

type Props = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterType: FilterType;
  onFilterChange: (type: FilterType) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
};

const filterOptions: FilterType[] = ["all", "caption", "hook", "script", "title", "hashtag", "description"];
const sortOptions: SortOption[] = ["newest", "oldest", "alphabetical"];

export default function FavoritesHeader({
  searchQuery,
  onSearchChange,
  filterType,
  onFilterChange,
  sortBy,
  onSortChange,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search your favorites..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-12 py-3 text-white placeholder-gray-500 transition focus:border-blue-500/40 focus:bg-white/10 focus:outline-none"
        />
      </div>

      {/* Filter and Sort */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filterOptions.map((option) => (
            <button
              key={option}
              onClick={() => onFilterChange(option)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filterType === option
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="md:ml-auto">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-white transition focus:border-blue-500/40 focus:outline-none"
          >
            {sortOptions.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-gray-900"
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
}
