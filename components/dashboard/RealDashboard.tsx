"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import CreateProjectModal from "./CreateProjectModal";

type Project = {
  id: string;
  name: string;
  created_at: string;
};

type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

export default function RealDashboard() {
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [remaining, setRemaining] = useState<number | string>("...");
    const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [items, setItems] = useState<ProjectItem[]>([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
  setLoading(true);

  try {
    const { data: projectData } = await supabase
      .from("user_projects")
      .select("*")
      .order("created_at", { ascending: false });

    const { data: itemData } = await supabase
      .from("project_items")
      .select("*");

      const {
  data: { user },
} = await supabase.auth.getUser();

if (user) {
  const { data: profile } = await supabase
    .from("profiles")
    .select("is_premium")
    .eq("id", user.id)
    .single();

  const premium = profile?.is_premium || false;

  setIsPremium(premium);

  if (premium) {
    setRemaining("Unlimited");
  } else {
    const res = await fetch("/api/usage/status", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.id,
      }),
    });

    const usage = await res.json();

    setRemaining(usage.remaining);
  }
}
    setProjects(projectData || []);
    setItems(itemData || []);
  } finally {
    setLoading(false);
  }
}
if (loading) {
  return (
    <div className="space-y-6">
      <div className="h-20 animate-pulse rounded-3xl bg-white/5"></div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {[1,2,3,4].map((i) => (
          <div
            key={i}
            className="h-36 animate-pulse rounded-3xl bg-white/5"
          />
        ))}
      </div>
    </div>
  );
}
  return (
    <><section className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            👋 Welcome back
          </h1>

          <p className="mt-2 text-gray-400">
            Manage all your AI content from one place.
          </p>
        </div>

        <button
          onClick={() => alert("🚧 Create Project modal coming soon")}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition"
        >
          + New Project
        </button>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-gray-400">Projects</p>
          <h2 className="mt-3 text-4xl font-black">
            {projects.length}
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-gray-400">AI Content</p>
          <h2 className="mt-3 text-4xl font-black">
            {items.length}
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-gray-400">Pinned</p>
          <h2 className="mt-3 text-4xl font-black">
            {items.filter((i) => i.pinned).length}
          </h2>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-gray-400">Favorites</p>
          <h2 className="mt-3 text-4xl font-black">
            {items.filter((i) => i.favorite).length}
          </h2>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

  <p className="text-gray-400">Plan</p>

<h2 className="mt-3 text-3xl font-black">
  {isPremium ? "👑 Premium" : "⭐ Free"}
</h2>

<p className="mt-3 text-gray-400">
  {isPremium
    ? "Unlimited AI Generations"
    : `${remaining} AI generations remaining today`}
</p>
</div>

      </div>

      {/* Content Grid */}

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-5 text-2xl font-bold">
            📁 Recent Projects
          </h2>

          {projects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
              <h3 className="text-xl font-semibold">No Projects Yet</h3>
              <p className="mt-2 text-gray-400">
                Create your first AI project to start generating content.
              </p>

              <button
  onClick={() => setOpenModal(true)}
  className="w-full rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700 transition"
>
  Create Project
</button>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  onClick={() => router.push(`/projects/${project.id}`)}
                  className="cursor-pointer rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-blue-500"
                >
                  <h3 className="font-semibold">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    {new Date(project.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-5 text-2xl font-bold">
          ⚡ Quick Actions
        </h2>

        <div className="space-y-3">

          <button
  onClick={() => setOpenModal(true)}
  className="w-full rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700 transition"
>
  Create Project
</button>
          <button
            onClick={() => {
              if (projects.length > 0) {
                router.push(`/projects/${projects[0].id}`);
              }
            } }
            className="w-full rounded-xl bg-[#1c2128] px-5 py-3 hover:bg-[#242b35] transition"
          >
            Generate AI Content
          </button>

        </div>

      </div>

    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-2xl font-bold">
          🕒 Recent AI Activity
        </h2>

        {items.length === 0 ? (
          <p className="text-gray-400">
            No AI content generated yet.
          </p>
        ) : (
          <div className="space-y-3">

            {items.slice(0, 5).map((item) => (

              <div
                key={item.id}
                onClick={() => router.push(`/projects/${item.project_id}`)}
                className="cursor-pointer rounded-xl border border-white/10 bg-black/20 p-4 transition hover:border-blue-500 hover:bg-white/10"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                  <span className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">
                    {item.type.toUpperCase()}
                  </span>

                  <span className="text-sm text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>

                </div>

                <p className="mt-3 line-clamp-2 text-gray-300">
                  {item.content}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>
      <CreateProjectModal
  open={openModal}
  onClose={() => setOpenModal(false)}
  onCreated={loadDashboard}
/>
    </section></>
  );
}