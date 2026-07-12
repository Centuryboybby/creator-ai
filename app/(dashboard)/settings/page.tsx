"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import SettingsLoadingSkeleton from "@/components/dashboard/SettingsLoadingSkeleton";
import SettingsProfile from "@/components/dashboard/SettingsProfile";
import SettingsPreferences from "@/components/dashboard/SettingsPreferences";
import SettingsAppearance from "@/components/dashboard/SettingsAppearance";
import SettingsSecurity from "@/components/dashboard/SettingsSecurity";
import SettingsStats from "@/components/dashboard/SettingsStats";
import SettingsSubscription from "@/components/dashboard/SettingsSubscription";

type UserProfile = {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  created_at: string;
};

type UserPreferences = {
  default_tone: string;
  default_platform: string;
  default_length: string;
};

type UserAppearance = {
  dark_mode: boolean;
  glass_ui: boolean;
  accent_color: string;
};

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>({
    default_tone: "professional",
    default_platform: "instagram",
    default_length: "medium",
  });
  const [appearance, setAppearance] = useState<UserAppearance>({
    dark_mode: true,
    glass_ui: true,
    accent_color: "blue",
  });
  const [stats, setStats] = useState({
    projects: 0,
    generations: 0,
    favorites: 0,
    pinned: 0,
  });

  useEffect(() => {
    loadUserData();
  }, []);

  async function loadUserData() {
    setLoading(true);
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        toast.error("Not authenticated");
        return;
      }

      // Load user profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authUser.id)
        .single();

      if (profile) {
        setUser({
          id: authUser.id,
          email: authUser.email || "",
          full_name: profile.full_name || "User",
          avatar_url: profile.avatar_url || "",
          created_at: profile.created_at || new Date().toISOString(),
        });
      } else {
        setUser({
          id: authUser.id,
          email: authUser.email || "",
          full_name: "User",
          avatar_url: "",
          created_at: new Date().toISOString(),
        });
      }

      // Load preferences
      const { data: prefs } = await supabase
        .from("user_preferences")
        .select("*")
        .eq("user_id", authUser.id)
        .single();

      if (prefs) {
        setPreferences({
          default_tone: prefs.default_tone || "professional",
          default_platform: prefs.default_platform || "instagram",
          default_length: prefs.default_length || "medium",
        });
      }

      // Load appearance
      const { data: app } = await supabase
        .from("user_appearance")
        .select("*")
        .eq("user_id", authUser.id)
        .single();

      if (app) {
        setAppearance({
          dark_mode: app.dark_mode ?? true,
          glass_ui: app.glass_ui ?? true,
          accent_color: app.accent_color || "blue",
        });
      }

      // Load stats
      const { data: projects } = await supabase
        .from("user_projects")
        .select("id", { count: "exact" })
        .eq("user_id", authUser.id);

      const { data: items } = await supabase
  .from("project_items")
  .select("id, favorite, pinned", { count: "exact" });

      const favorites = items?.filter((i) => i.favorite)?.length || 0;
      const pinned = items?.filter((i) => i.pinned)?.length || 0;

      setStats({
        projects: projects?.length || 0,
        generations: items?.length || 0,
        favorites,
        pinned,
      });
    } catch (error) {
      console.error("Error loading user data:", error);
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <SettingsLoadingSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">⚙️ Settings</h1>
        <p className="mt-2 text-gray-400">
          Manage your account, preferences, and subscription
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Profile */}
        {user && (
          <SettingsProfile
            user={user}
            onUpdate={() => loadUserData()}
          />
        )}

        {/* AI Preferences */}
        <SettingsPreferences
          preferences={preferences}
          onUpdate={() => loadUserData()}
        />

        {/* Appearance */}
        <SettingsAppearance
          appearance={appearance}
          onUpdate={() => loadUserData()}
        />

        {/* Stats */}
        <SettingsStats stats={stats} />

        {/* Subscription */}
        <SettingsSubscription />

        {/* Security */}
        <SettingsSecurity onLogout={() => loadUserData()} />
      </div>
    </motion.div>
  );
}
