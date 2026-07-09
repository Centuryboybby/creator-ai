"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

export default function CreateProjectModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function createProject() {
    if (!name.trim()) {
      toast.error("Enter project name");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("user_projects")
      .insert({
        name,
      });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Project created!");

    setName("");

    onCreated();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >

      <div
        className="w-full max-w-md rounded-3xl bg-[#161b22] p-8"
        onClick={(event) => event.stopPropagation()}
      >

        <h2 className="mb-6 text-2xl font-bold">
          Create Project
        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project name..."
          className="mb-6 w-full rounded-xl border border-white/10 bg-[#0d1117] p-4 text-white outline-none"
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-xl bg-gray-700 px-5 py-3"
          >
            Cancel
          </button>

          <button
            onClick={createProject}
            disabled={loading}
            className="rounded-xl bg-blue-600 px-5 py-3"
          >
            {loading ? "Creating..." : "Create"}
          </button>

        </div>

      </div>

    </div>
  );
}