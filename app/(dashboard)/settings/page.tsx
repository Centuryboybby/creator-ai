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

      // Load everything in parallel
const [
  { data: profile },
  { data: prefs },
  { data: app },
  { data: projects },
  { data: items },
] = await Promise.all([
  supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .single(),

  supabase
    .from("user_preferences")
    .select("*")
    .eq("user_id", authUser.id)
    .single(),

  supabase
    .from("user_appearance")
    .select("*")
    .eq("user_id", authUser.id)
    .single(),

  supabase
    .from("user_projects")
    .select("id")
    .eq("user_id", authUser.id),

  supabase
    .from("project_items")
    .select("id, favorite, pinned")
    .eq("user_id", authUser.id),
]);

// User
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

// Preferences
if (prefs) {
  setPreferences({
    default_tone: prefs.default_tone || "professional",
    default_platform: prefs.default_platform || "instagram",
    default_length: prefs.default_length || "medium",
  });
}

// Appearance
if (app) {
  setAppearance({
    dark_mode: app.dark_mode ?? true,
    glass_ui: app.glass_ui ?? true,
    accent_color: app.accent_color || "blue",
  });
}

// Stats
const favorites = items?.filter((i) => i.favorite).length || 0;
const pinned = items?.filter((i) => i.pinned).length || 0;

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
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

  <div>
    <span className="text-blue-400 font-semibold">
      Account Center
    </span>

    <h1 className="mt-2 text-5xl font-black">
      Settings
    </h1>

    <p className="mt-3 text-lg text-gray-400">
      Manage your profile, AI preferences, security and subscription.
    </p>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
    <p className="text-sm text-gray-400">
      Signed in as
    </p>

    <p className="mt-1 font-semibold">
      {user?.email}
    </p>
  </div>

</div>
      </div>

      {/* Settings Sections */}
<div className="space-y-8">

  {/* Profile */}
  {user && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <SettingsProfile
        user={user}
        onUpdate={() => loadUserData()}
      />
    </motion.div>
  )}

  {/* AI Preferences */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.35 }}
  >
    <SettingsPreferences
      preferences={preferences}
      onUpdate={() => loadUserData()}
    />
  </motion.div>

  {/* Appearance */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
  >
    <SettingsAppearance
      appearance={appearance}
      onUpdate={() => loadUserData()}
    />
  </motion.div>

  {/* Stats */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45 }}
  >
    <SettingsStats stats={stats} />
  </motion.div>

  {/* Subscription */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <SettingsSubscription />
  </motion.div>

  {/* Security */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.55 }}
  >
    <SettingsSecurity
      onLogout={() => loadUserData()}
    />
  </motion.div>

</div>

</motion.div>
);
}