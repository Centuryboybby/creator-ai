"use client";

import { useEffect, useState } from "react";
import { Pencil, Check, X, Trash2, Copy } from "lucide-react";
import toast from "react-hot-toast";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import ExportMenu from "./ExportMenu";

type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

type Props = {
  projectId: string;
  projectName: string;
  createdAt: string;
  items: ProjectItem[];
  exportPDF: () => void;
};

export default function ProjectHeader({
  projectId,
  projectName,
  createdAt,
  items,
  exportPDF,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(projectName);
  const [saving, setSaving] = useState(false);

  const router = useRouter();
const [deleting, setDeleting] = useState(false);

useEffect(() => {
  setName(projectName);
}, [projectName]);

  async function saveName() {
    if (!name.trim()) return;

    setSaving(true);

    const { error } = await supabase
      .from("user_projects")
      .update({
        name: name.trim(),
      })
      .eq("id", projectId);

    setSaving(false);

    if (error) {
      toast.error("Rename failed");
      return;
    }

    toast.success("Project renamed");
    setEditing(false);
  }
  async function deleteProject() {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this project? This cannot be undone."
  );

  if (!confirmDelete) return;

  setDeleting(true);

  try {
    // Delete all project items first
    const { error: itemsError } = await supabase
      .from("project_items")
      .delete()
      .eq("project_id", projectId);

    if (itemsError) throw itemsError;

    // Delete the project
    const { error: projectError } = await supabase
      .from("user_projects")
      .delete()
      .eq("id", projectId);

    if (projectError) throw projectError;

    toast.success("Project deleted successfully");

    router.push("/dashboard");
    router.refresh();
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete project");
  } finally {
    setDeleting(false);
  }
}
async function duplicateProject() {
  try {
    const { data: project, error: projectError } = await supabase
      .from("user_projects")
      .insert({
        name: `${name} (Copy)`,
      })
      .select()
      .single();

    if (projectError) throw projectError;

    if (items.length > 0) {
      const duplicatedItems = items.map((item) => ({
        project_id: project.id,
        type: item.type,
        content: item.content,
        pinned: item.pinned,
        favorite: item.favorite,
      }));

      const { error } = await supabase
        .from("project_items")
        .insert(duplicatedItems);

      if (error) throw error;
    }

    toast.success("Project duplicated");

    router.push(`/projects/${project.id}`);
  } catch (err) {
    console.error(err);
    toast.error("Failed to duplicate project");
  }
}

  return (
    <div className="mb-10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          {!editing ? (
            <div className="flex items-center gap-3">

              <h1 className="text-3xl font-bold sm:text-4xl break-words">
                📁 {name}
              </h1>

              <button
                onClick={() => setEditing(true)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <Pencil size={18} />
              </button>

            </div>
          ) : (
            <div className="flex items-center gap-3">

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl bg-[#1b2330] px-4 py-2 text-2xl font-bold outline-none"
              />

              <button
                onClick={saveName}
                disabled={saving}
                className="rounded-lg bg-green-600 p-2"
              >
                <Check size={18} />
              </button>

              <button
                onClick={() => {
                  setEditing(false);
                  setName(projectName);
                }}
                className="rounded-lg bg-red-600 p-2"
              >
                <X size={18} />
              </button>

            </div>
          )}

          <p className="mt-2 text-gray-400">
            Created on {createdAt}
          </p>

        </div>

        <div className="flex items-center gap-3">

<button
  onClick={duplicateProject}
  className="rounded-xl bg-blue-600 p-3 transition hover:bg-blue-700"
  title="Duplicate Project"
>
  <Copy size={18} />
</button>

  <ExportMenu
    projectName={name}
    items={items}
    exportPDF={exportPDF}
  />

  <button
    onClick={deleteProject}
    disabled={deleting}
    className="rounded-xl bg-red-600 p-3 transition hover:bg-red-700 disabled:opacity-50"
    title="Delete Project"
  >
    <Trash2 size={18} />
  </button>

</div>

      </div>
    </div>
  );
}