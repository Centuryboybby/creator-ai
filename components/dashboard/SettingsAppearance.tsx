"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

type UserAppearance = {
  dark_mode: boolean;
  glass_ui: boolean;
  accent_color: string;
};

type Props = {
  appearance: UserAppearance;
  onUpdate: () => void;
};

const accentColors = [
  { name: "blue", bg: "bg-blue-500", label: "Blue" },
  { name: "purple", bg: "bg-purple-500", label: "Purple" },
  { name: "green", bg: "bg-green-500", label: "Green" },
  { name: "red", bg: "bg-red-500", label: "Red" },
];

export default function SettingsAppearance({
  appearance: initialAppearance,
  onUpdate,
}: Props) {
  const [appearance, setAppearance] = useState(initialAppearance);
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
        .from("user_appearance")
        .upsert(
          {
            user_id: user.id,
            ...appearance,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id" }
        );

      if (error) {
        toast.error("Failed to save appearance");
        return;
      }

      toast.success("Appearance updated!");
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
      transition={{ delay: 0.2 }}
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <Palette size={24} />
          Appearance
        </h2>
      </div>

      {/* Dark Mode Toggle */}
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
        <div>
          <p className="font-semibold">🌙 Dark Mode</p>
          <p className="text-sm text-gray-400 mt-1">
            Enable dark theme for reduced eye strain
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setAppearance({ ...appearance, dark_mode: !appearance.dark_mode })}
          className={`relative h-8 w-14 rounded-full transition-colors ${
            appearance.dark_mode ? "bg-blue-600" : "bg-gray-600"
          }`}
        >
          <motion.div
            animate={{ x: appearance.dark_mode ? 28 : 4 }}
            className="absolute top-1 h-6 w-6 rounded-full bg-white"
          />
        </motion.button>
      </div>

      {/* Glass UI Toggle */}
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
        <div>
          <p className="font-semibold">✨ Glassmorphism UI</p>
          <p className="text-sm text-gray-400 mt-1">
            Enable modern glass UI effects
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setAppearance({ ...appearance, glass_ui: !appearance.glass_ui })}
          className={`relative h-8 w-14 rounded-full transition-colors ${
            appearance.glass_ui ? "bg-purple-600" : "bg-gray-600"
          }`}
        >
          <motion.div
            animate={{ x: appearance.glass_ui ? 28 : 4 }}
            className="absolute top-1 h-6 w-6 rounded-full bg-white"
          />
        </motion.button>
      </div>

      {/* Accent Color */}
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-4">
          Accent Color
        </label>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {accentColors.map((color) => (
            <motion.button
              key={color.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setAppearance({ ...appearance, accent_color: color.name })
              }
              className={`relative flex items-center gap-3 rounded-2xl border-2 p-4 transition ${
                appearance.accent_color === color.name
                  ? "border-white bg-white/10"
                  : "border-transparent hover:border-white/20"
              }`}
            >
              <div className={`h-6 w-6 rounded-full ${color.bg}`} />
              <span className="font-medium">{color.label}</span>
              {appearance.accent_color === color.name && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 text-lg"
                >
                  ✓
                </motion.div>
              )}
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
        className="w-full rounded-xl bg-gradient-to-r from-pink-600 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg shadow-pink-500/30 transition hover:shadow-xl hover:shadow-pink-500/40 disabled:opacity-50"
      >
        {saving ? (
          <>
            <span className="inline-block animate-spin mr-2">⏳</span>
            Saving...
          </>
        ) : (
          <>
            <Save size={18} className="inline mr-2" />
            Save Appearance
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
