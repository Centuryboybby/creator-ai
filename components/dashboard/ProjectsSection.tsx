"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ProjectsSection() {
 const [projectName, setProjectName] = useState("");
const [showModal, setShowModal] = useState(false);
const [creating, setCreating] = useState(false);
const [projects, setProjects] = useState<any[]>([]);
const [loadingProjects, setLoadingProjects] = useState(true);

useEffect(() => {
  loadProjects();
}, []);

const loadProjects = async () => {
  setLoadingProjects(true);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    setProjects([]);
    setLoadingProjects(false);
    return;
  }

  const { data, error } = await supabase
    .from("user_projects")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    toast.error("Unable to load projects.");
    setProjects([]);
    setLoadingProjects(false);
    return;
  }

  setProjects(data || []);
  setLoadingProjects(false);
};
const deleteProject = async (id: string) => {
  const confirmed = window.confirm(
    "Delete this project?"
  );

  if (!confirmed) return;

  const { error } = await supabase
    .from("user_projects")
    .delete()
    .eq("id", id);

  if (error) {
    toast.error("Failed to delete.");
    return;
  }

  toast.success("Project deleted.");

  loadProjects();
};
const createProject = async () => {
  if (!projectName.trim()) {
    toast.error("Enter a project name.");
    return;
  }

  setCreating(true);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    toast.error("Please login again.");
    setCreating(false);
    return;
  }

  const { error } = await supabase
    .from("user_projects")
    .insert({
      user_id: user.id,
      name: projectName.trim(),
    });

  setCreating(false);

  if (error) {
    toast.error(error.message || "Failed to create project.");
    return;
}

  toast.success("Project created! 🎉");
  setProjectName("");
  setShowModal(false);
  loadProjects();
};
  return (
    <section className="mt-14">
      <div className="flex items-center justify-between">

        <h2 className="text-3xl font-bold">
          📁 Projects
        </h2>

        <button
  onClick={() => setShowModal(true)}
  className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition"
>
  + New Project
</button>

      </div>

      <div className="mt-6">

  {loadingProjects ? (

    <div className="rounded-3xl border border-gray-700 p-8 text-center">
      Loading projects...
    </div>

  ) : projects.length === 0 ? (

    <div className="rounded-3xl border border-dashed border-gray-700 p-10 text-center">

      <h3 className="text-2xl font-semibold">
        No projects yet
      </h3>

      <p className="mt-3 text-gray-400">
        Create your first project to organize captions,
        titles, hooks and scripts.
      </p>

    </div>

  ) : (

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

      {projects.map((project) => (
        <div key={project.id} className="relative">
          <Link
            href={`/projects/${project.id}`}
            className="block rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
          >
            <div className="flex items-start justify-between">
              <div className="text-4xl">📁</div>
              <div className="text-sm text-gray-400">&nbsp;</div>
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {project.name}
            </h3>

            <p className="mt-2 text-gray-400 text-sm">
              Created recently
            </p>
          </Link>

          <button
            onClick={() => deleteProject(project.id)}
            className="absolute right-4 top-4 rounded-lg bg-red-500/20 px-3 py-1 text-sm text-red-400 transition hover:bg-red-500 hover:text-white"
            aria-label={`Delete project ${project.name}`}
          >
            🗑️
          </button>
        </div>
      ))}

    </div>

  )}

</div>
      {showModal && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    onClick={() => setShowModal(false)}
  >

    <div
      className="w-full max-w-md rounded-3xl bg-[#161b22] p-8 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >

      <h2 className="text-2xl font-bold">
        📁 New Project
      </h2>

      <input
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
        placeholder="Project name..."
        className="mt-6 w-full rounded-xl border border-gray-700 bg-[#0d1117] p-4 outline-none focus:border-blue-500"
      />

      <div className="mt-8 flex justify-end gap-3">

        <button
          onClick={() => setShowModal(false)}
          className="rounded-xl bg-gray-700 px-5 py-3 hover:bg-gray-600"
        >
          Cancel
        </button>

        <button
  onClick={createProject}
  disabled={creating}
  className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700 disabled:opacity-50"
>
  {creating ? "Creating..." : "Create"}
</button>

      </div>

    </div>

  </div>
)}
    </section>
  );
}