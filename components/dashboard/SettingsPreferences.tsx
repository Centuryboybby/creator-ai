"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

type UserPreferences = {
  default_tone: string;
  default_platform: string;
  default_length: string;
};

type Props = {
  preferences: UserPreferences;
  onUpdate: () => void;
};

const toneOptions = [
  "professional",
  "casual",
  "creative",
  "humorous",
  "inspirational",
];
const platformOptions = ["instagram", "tiktok", "youtube", "twitter", "linkedin"];
const lengthOptions = ["short", "medium", "long"];

export default function SettingsPreferences({
  preferences: initialPreferences,
  onUpdate,
}: Props) {
  const [preferences, setPreferences] = useState(initialPreferences);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toast.error("Not authenticated");
        return;
      }

      const { error } = await supabase
        .from("user_preferences")
        .upsert(
          {
            user_id: user.id,
            ...preferences,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id" }
        );

      if (error) {
        toast.error("Failed to save preferences");
        return;
      }

      toast.success("Preferences updated!");
      onUpdate();
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <Zap size={24} />
          AI Preferences
        </h2>
      </div>

      {/* Default Tone */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Default Tone
        </label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {toneOptions.map((tone) => (
            <motion.button
              key={tone}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPreferences({ ...preferences, default_tone: tone })}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                preferences.default_tone === tone
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {tone.charAt(0).toUpperCase() + tone.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Default Platform */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Default Platform
        </label>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          {platformOptions.map((platform) => (
            <motion.button
              key={platform}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setPreferences({ ...preferences, default_platform: platform })
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                preferences.default_platform === platform
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Default Content Length */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-3">
          Default Content Length
        </label>
        <div className="grid grid-cols-3 gap-2">
          {lengthOptions.map((length) => (
            <motion.button
              key={length}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setPreferences({ ...preferences, default_length: length })
              }
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                preferences.default_length === length
                  ? "bg-green-600 text-white shadow-lg shadow-green-500/30"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {length.charAt(0).toUpperCase() + length.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:shadow-xl hover:shadow-purple-500/40 disabled:opacity-50"
      >
        {saving ? (
          <>
            <span className="inline-block animate-spin mr-2">⏳</span>
            Saving...
          </>
        ) : (
          <>
            <Save size={18} className="inline mr-2" />
            Save Preferences
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
