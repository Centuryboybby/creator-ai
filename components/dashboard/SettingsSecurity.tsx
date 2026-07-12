"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, LogOut, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type Props = {
  onLogout: () => void;
};

export default function SettingsSecurity({ onLogout }: Props) {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleChangePassword() {
    if (!newPassword.trim()) {
      toast.error("Password cannot be empty");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        toast.error("Failed to change password");
        return;
      }

      toast.success("Password changed successfully!");
      setShowPasswordModal(false);
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        toast.error("Failed to logout");
        return;
      }

      toast.success("Logged out successfully!");
      onLogout();
      router.push("/");
    } catch (error) {
      toast.error("An error occurred");
    }
  }

  async function handleDeleteAccount() {
    if (!confirm("Are you sure? This action cannot be undone!")) return;

    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toast.error("Not authenticated");
        return;
      }

      // Delete user data
      await supabase.from("user_projects").delete().eq("user_id", user.id);
      await supabase.from("project_items").delete().eq("user_id", user.id);
      await supabase.from("profiles").delete().eq("id", user.id);
      await supabase.from("user_preferences").delete().eq("user_id", user.id);
      await supabase.from("user_appearance").delete().eq("user_id", user.id);

      // Delete user account
      const { error } = await supabase.auth.admin.deleteUser(user.id);

      if (error) {
        toast.error("Failed to delete account");
        return;
      }

      toast.success("Account deleted successfully");
      await supabase.auth.signOut();
      router.push("/");
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
    >
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 -mx-6 -mt-6 border-b border-white/10 bg-white/5 backdrop-blur-xl px-6 py-4 md:-mx-8 md:-mt-8 md:px-8">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <Lock size={24} />
          Security
        </h2>
      </div>

      {/* Change Password */}
      <div className="space-y-3">
        <h3 className="font-semibold">🔐 Change Password</h3>
        <p className="text-sm text-gray-400">
          Update your password to keep your account secure
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowPasswordModal(true)}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          Change Password
        </motion.button>
      </div>

      {/* Logout */}
      <div className="space-y-3 border-t border-white/10 pt-6">
        <h3 className="font-semibold">👋 Logout</h3>
        <p className="text-sm text-gray-400">
          Sign out from your current session
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-yellow-600/20 px-6 py-3 font-semibold text-yellow-400 transition hover:bg-yellow-600/30"
        >
          <LogOut size={18} />
          Logout
        </motion.button>
      </div>

      {/* Delete Account */}
      <div className="space-y-3 border-t border-white/10 pt-6">
        <h3 className="font-semibold">🗑️ Delete Account</h3>
        <p className="text-sm text-gray-400">
          Permanently delete your account and all data
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDeleteModal(true)}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-600/20 px-6 py-3 font-semibold text-red-400 transition hover:bg-red-600/30"
        >
          <Trash2 size={18} />
          Delete Account
        </motion.button>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b1220] p-6 md:p-8"
          >
            <h3 className="text-xl font-bold">Change Password</h3>

            <div className="mt-6 space-y-4">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 transition focus:border-blue-500/40 focus:outline-none"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 transition focus:border-blue-500/40 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowPasswordModal(false)}
                disabled={loading}
                className="flex-1 rounded-xl border border-white/10 px-4 py-2.5 font-semibold text-white transition hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleChangePassword}
                disabled={loading}
                className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
