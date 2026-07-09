"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      setUserId(user.id);

      const { data } = await supabase
        .from("user_favorites")
        .select("tool_name")
        .eq("user_id", user.id);

      if (data) {
        setFavorites(data.map((item) => item.tool_name));
      }

      setLoading(false);
    };

    loadFavorites();
  }, []);

  const toggleFavorite = async (toolName: string) => {
    if (!userId) return;

    const isFavorite = favorites.includes(toolName);

    if (isFavorite) {
      await supabase
        .from("user_favorites")
        .delete()
        .eq("user_id", userId)
        .eq("tool_name", toolName);

      setFavorites((prev) => prev.filter((t) => t !== toolName));

      toast.success("Removed from favorites");
    } else {
      await supabase.from("user_favorites").insert({
        user_id: userId,
        tool_name: toolName,
      });

      setFavorites((prev) => [...prev, toolName]);

      toast.success("Added to favorites ⭐");
    }
  };

  return {
    favorites,
    toggleFavorite,
    loading,
  };
}