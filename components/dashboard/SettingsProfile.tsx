"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Calendar, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

type UserProfile = {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  created_at: string;
};

type Props = {
  user: UserProfile;
  onUpdate: () => void;
};

export default function SettingsProfile({ user, onUpdate }: Props) {
  const [fullName, setFullName] = useState(user.full_name);
  const [saving, setSaving] = useState(false);

  const joinedDate = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  async function handleSave() {
    if (!fullName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: fullName })
        .eq("id", user.id);

      if (error) {
        toast.error("Failed to save profile");
        return;
      }

      toast.success("Profile updated!");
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
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <User size={24} />
          Profile
        </h2>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative"
        >
          <div className="h-24 w-24 rounded-2xl border-2 border-white/20 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold">
            {user.full_name.charAt(0).toUpperCase()}
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-2 text-white hover:bg-blue-700"
          >
            📷
          </motion.button>
        </motion.div>
        <p className="text-sm text-gray-400">
          Click camera to upload avatar (coming soon)
        </p>
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            <User size={16} className="inline mr-2" />
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 transition focus:border-blue-500/40 focus:bg-white/10 focus:outline-none"
            placeholder="Your name"
          />
        </div>

        {/* Email (Read-only) */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            <Mail size={16} className="inline mr-2" />
            Email (Read-only)
          </label>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-gray-400">
            {user.email}
          </div>
        </div>

        {/* Joined Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            <Calendar size={16} className="inline mr-2" />
            Joined Date
          </label>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-gray-400">
            {joinedDate}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-xl hover:shadow-blue-500/40 disabled:opacity-50"
      >
        {saving ? (
          <>
            <span className="inline-block animate-spin mr-2">⏳</span>
            Saving...
          </>
        ) : (
          <>
            <Save size={18} className="inline mr-2" />
            Save Profile
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
