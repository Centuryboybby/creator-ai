"use client";

import CountUp from "react-countup";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import ProductivityCard from "@/components/dashboard/ProductivityCard";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MoreVertical } from "lucide-react";
import CreateProjectModal from "./CreateProjectModal";
import DeleteProjectModal from "./DeleteProjectModal";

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
  const [deleteOpen, setDeleteOpen] = useState(false);
const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPremium, setIsPremium] = useState<boolean | null>(null);
  const [remaining, setRemaining] = useState<number | string>("...");
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState<string | null>(null);
    const [deleteProject, setDeleteProject] = useState<Project | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [renameProject, setRenameProject] = useState<Project | null>(null);
const [newProjectName, setNewProjectName] = useState("");
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
  loadDashboard();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(() => {
    loadDashboard();
  });

  const handleClickOutside = (event: MouseEvent) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target as Node)
    ) {
      setMenuOpen(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    subscription.unsubscribe();
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);
async function handleDeleteProject() {
  if (!selectedProject) return;

  try {
    // Delete all AI items first
    await supabase
      .from("project_items")
      .delete()
      .eq("project_id", selectedProject.id);

    // Delete the project
    await supabase
      .from("user_projects")
      .delete()
      .eq("id", selectedProject.id);

    toast.success("Project deleted 🗑️");

    setDeleteOpen(false);
    setSelectedProject(null);

    loadDashboard();
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete project");
  }
}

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
    const {
  data: { session },
} = await supabase.auth.getSession();

const res = await fetch("/api/usage/status", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.access_token}`,
  },
});

    const usage = await res.json();

console.log("USAGE RESPONSE:", usage);

setRemaining(usage.remaining);
  }
}
    setProjects(projectData || []);
    setItems(itemData || []);
  } finally {
    setLoading(false);
  }
}
const pinnedProjectIds = new Set(
  items.filter((item) => item.pinned).map((item) => item.project_id)
);
const favoriteProjectIds = new Set(
  items.filter((item) => item.favorite).map((item) => item.project_id)
);

const filteredProjects = [...projects]
  .filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter((project) =>
    showFavorites ? favoriteProjectIds.has(project.id) : true
  )
  .sort((a, b) => {
  const aPinned = pinnedProjectIds.has(a.id);
  const bPinned = pinnedProjectIds.has(b.id);

  if (aPinned !== bPinned) {
    return aPinned ? -1 : 1;
  }
  
  switch (sortBy) {
    case "oldest":
      return (
        new Date(a.created_at).getTime() -
        new Date(b.created_at).getTime()
      );

    case "az":
      return a.name.localeCompare(b.name);

    case "za":
      return b.name.localeCompare(a.name);

    default:
      return (
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
      );
  }
});

const hour = new Date().getHours();

const greeting =
  hour < 12
    ? "Good Morning"
    : hour < 18
    ? "Good Afternoon"
    : "Good Evening";

if (loading) {
  return (
    <div className="space-y-6">
      <div className="h-20 animate-pulse rounded-3xl bg-white/5"></div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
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
    <section className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
  <span className="text-blue-400 font-semibold">
    {greeting} 👋
  </span>

  <h1 className="mt-2 text-5xl font-black">
    Welcome Back
  </h1>

  <p className="mt-3 text-gray-400">
    Manage your AI projects and generate amazing content.
  </p>

  <div className="mt-5 flex flex-wrap gap-3">

    <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm">
      📁 {projects.length} Total Projects
    </span>

    <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm">
      🤖 {items.length} Generated Content
    </span>

    <span className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm">
      {isPremium ? "👑 Premium" : "⭐ Free"}
    </span>

  </div>
</div>

        <div className="flex flex-wrap gap-4">

  <button
    onClick={() => setOpenModal(true)}
    className="group rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 font-bold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40"
  >
    <span className="flex items-center gap-2">
      ➕ New Project
      <span className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </span>
  </button>

  <button
    onClick={() => router.push("/tools/video-idea-generator")}
    className="group rounded-2xl border border-white/10 bg-white/5 px-7 py-4 font-bold backdrop-blur-xl transition-all duration-300 hover:border-blue-500 hover:bg-white/10"
  >
    <span className="flex items-center gap-2">
      ⚡ Generate Idea
      <span className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </span>
  </button>

</div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
    
          <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
   whileHover={{
  scale: 1.03,
  y: -8,
  rotateX: 3,
}}
whileTap={{
  scale: 0.98,
}}
  className="
    group
    relative
    cursor-pointer
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-150
    hover:border-blue-400/40
    hover:ring-blue-500/30
    hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]
  "
>
  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

<div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />
  <div className="relative z-10">
  <p className="flex items-center gap-2 text-gray-400">
  <span className="text-3xl">📁</span>
  <span>Projects</span>
</p>

  <h2 className="mt-3 text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
  <CountUp end={projects.length} duration={1.2} />
</h2>
  </div>
</motion.div>

<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  whileHover={{
  scale: 1.03,
  y: -8,
  rotateX: 3,
}}
whileTap={{
  scale: 0.98,
}}
  className="
    group
    relative
    cursor-pointer
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-150
    hover:border-blue-400/40
    hover:ring-blue-500/30
    hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]
  "
> 
<div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

<div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />
  <div className="relative z-10">
         <p className="flex items-center gap-2 text-gray-400">
  <span className="text-3xl">🚀</span>
  <span>AI Content</span>
</p>
          <h2 className="mt-3 text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
  <CountUp end={projects.length} duration={1.2} />
</h2>
           </div>
        </motion.div>

        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  whileHover={{
  scale: 1.03,
  y: -8,
  rotateX: 3,
}}
whileTap={{
  scale: 0.98,
}}
  className="
    group
    relative
    cursor-pointer
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-150
    hover:border-blue-400/40
    hover:ring-blue-500/30
    hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]
  "
>
  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

<div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />
  <div className="relative z-10">
          <p className="flex items-center gap-2 text-gray-400">
  <span className="text-3xl">📌</span>
  <span>Pinned Projects</span>
</p>
          <h2 className="mt-3 text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
  <CountUp end={projects.length} duration={1.2} />
</h2>
           </div>
        </motion.div>

        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  whileHover={{
  scale: 1.03,
  y: -8,
  rotateX: 3,
}}
whileTap={{
  scale: 0.98,
}}
  className="
    group
    relative
    cursor-pointer
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-150
    hover:border-blue-400/40
    hover:ring-blue-500/30
    hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]
  "
>
  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

<div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />
<div className="relative z-10">
          <p className="flex items-center gap-2 text-gray-400">
  <span className="text-3xl">❤️</span>
  <span>Favorite Projects</span>
</p>
          <h2 className="mt-3 text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
  <CountUp end={projects.length} duration={1.2} />
</h2>
           </div>
        </motion.div>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  whileHover={{
  scale: 1.03,
  y: -8,
  rotateX: 3,
}}
whileTap={{
  scale: 0.98,
}}
 
  className="
    group
    relative
    cursor-pointer
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-150
    hover:border-blue-400/40
    hover:ring-blue-500/30
    hover:shadow-[0_0_60px_rgba(59,130,246,0.35)]
  "
>
  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/30" />

<div className="absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/20" />
  
<div className="relative z-10">
  <p className="text-gray-400">Plan</p>

{isPremium === null ? (
  <>
    <div className="mt-3 h-8 w-32 animate-pulse rounded bg-white/10" />
    <div className="mt-3 h-4 w-48 animate-pulse rounded bg-white/10" />
  </>
) : (
  <>
    <h2 className="mt-3 text-3xl font-black">
      {isPremium ? "👑 Premium" : "⭐ Free"}
    </h2>

    <p className="mt-3 text-gray-400">
      {isPremium
        ? "Unlimited AI Generations"
        : `${remaining} AI generations remaining today`}
    </p>
  </>
)}
 </div>
</motion.div>

      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

  <div className="flex items-start justify-between">

    <div>
      <h2 className="text-3xl font-black">
        📈 Analytics
      </h2>

      <p className="mt-2 text-gray-400">
        Overview of your CreatorAI usage.
      </p>
    </div>

    <span className="rounded-full bg-blue-600/20 px-4 py-2 text-sm text-blue-400">
      Last 30 Days
    </span>

  </div>

  <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">

    <div>
      <AnalyticsChart />
      <ProductivityCard />
      <p className="text-gray-400">AI Generations</p>
      <h3 className="mt-2 text-4xl font-black">
        {items.length}
      </h3>
    </div>

    <div>
      <p className="text-gray-400">Projects</p>
      <h3 className="mt-2 text-4xl font-black">
        {projects.length}
      </h3>
    </div>

    <div>
      <p className="text-gray-400">Favorites</p>
      <h3 className="mt-2 text-4xl font-black">
        {favoriteProjectIds.size}
      </h3>
    </div>

    <div>
      <p className="text-gray-400">Pinned</p>
      <h3 className="mt-2 text-4xl font-black">
        {pinnedProjectIds.size}
      </h3>
    </div>

  </div>

</div>

      {/* Content Grid */}

      <div className="grid grid-cols-1 gap-6 2xl:grid-cols-2">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-5 text-2xl font-bold">
            📁 Recent Projects
          </h2>

<input
  type="text"
  placeholder="Search projects..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mb-5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-blue-500"
/>
<select
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  className="
    mb-5
    w-full
    rounded-xl
    border
    border-white/10
    bg-[#111827]
    px-4
    py-3
    text-white
    outline-none
    transition
    focus:border-blue-500
    focus:ring-2
    focus:ring-blue-500/30
  "
>

  <option className="bg-[#111827] text-white" value="newest">
    Newest First
  </option>

  <option className="bg-[#111827] text-white" value="oldest">
    Oldest First
  </option>

  <option className="bg-[#111827] text-white" value="az">
    A → Z
  </option>

  <option className="bg-[#111827] text-white" value="za">
    Z → A
  </option>

</select>

 <button
  onClick={() => setShowFavorites(!showFavorites)}
  className={`mb-5 w-full rounded-xl px-4 py-3 font-semibold transition ${
    showFavorites
      ? "bg-yellow-500 text-black"
      : "border border-white/10 bg-white/5 text-white hover:border-yellow-400"
  }`}
>
  
  {showFavorites ? "⭐ Showing Favorites" : "⭐ Show Favorites"}
  </button>
  {filteredProjects.length === 0 ? (
<div className="rounded-3xl border border-dashed border-white/10 bg-white/5 py-16 text-center">

<div className="text-6xl">
📂
</div>

<h2 className="mt-5 text-3xl font-bold">
No projects yet
</h2>

<p className="mt-3 text-gray-400">
Create your first AI workspace and start generating content.
</p>

<button
onClick={() => setOpenModal(true)}
className="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700"
>
Create Project
</button>

</div>
        
          ) : (
            <div className="space-y-3">
              {filteredProjects.slice(0, 5).map((project) => (
                <div
                  key={project.id}
                  onClick={() => router.push(`/projects/${project.id}`)}
className="
group
cursor-pointer
min-h-[110px]
rounded-2xl
border
border-white/10
bg-white/5
p-5
backdrop-blur-xl
transition-all
duration-300
hover:-translate-y-2
hover:scale-[1.02]
hover:border-blue-500
hover:shadow-lg
hover:shadow-blue-500/20
"                >
                  <div className="flex items-start justify-between">

  <div className="flex items-center gap-4">

    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-xl shadow-lg">
      📁
    </div>

    <div>

      <h3 className="text-lg font-bold text-white">
        {project.name}
      </h3>

      <p className="text-xs text-gray-500">
        AI Workspace
      </p>

    </div>

  </div>

  <div className="flex items-center gap-2">

  {pinnedProjectIds.has(project.id) && (
    <span className="rounded-full bg-blue-600 px-2 py-1 text-xs font-semibold">
      📌
    </span>
  )}

  <button
    onClick={(e) => {
      e.stopPropagation();
      setMenuOpen(menuOpen === project.id ? null : project.id);
    }}
    className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
  >
    <MoreVertical size={18} />
  </button>

  {menuOpen === project.id && (
  <div
    ref={menuRef}
     className="absolute right-5 top-16 z-50 w-44 rounded-2xl border border-white/10 bg-[#111827] p-2 shadow-2xl">

      <button
        onClick={(e) => {
          e.stopPropagation();
          setRenameProject(project);
setNewProjectName(project.name);
setMenuOpen(null);
        }}
        className="w-full rounded-xl px-3 py-2 text-left hover:bg-white/10"
      >
        ✏ Rename
      </button>

      <button
       onClick={async (e) => {
  e.stopPropagation();

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    setMenuOpen(null);

    const { data: newProject, error } = await supabase
  .from("user_projects")
  .insert({
    user_id: user.id,
    name: `${project.name} (Copy)`,
  })
  .select()
  .single();

if (error || !newProject) {
  throw error;
}
const { data: oldItems, error: oldItemsError } = await supabase
  .from("project_items")
  .select("*")
  .eq("project_id", project.id);

if (oldItemsError) {
  throw oldItemsError;
}
if (oldItems && oldItems.length > 0) {
  const copiedItems = oldItems.map((item) => ({
    user_id: user.id,
    project_id: newProject.id,
    type: item.type,
    content: item.content,
    pinned: item.pinned,
    favorite: item.favorite,
  }));

  const { error: copyError } = await supabase
    .from("project_items")
    .insert(copiedItems);

  if (copyError) {
    throw copyError;
  }
}
toast.success("Project duplicated 🎉");

loadDashboard();

  } catch (err) {
    console.error(err);
    toast.error("Failed to duplicate project");
  }
}}
        className="w-full rounded-xl px-3 py-2 text-left hover:bg-white/10"
      >
        📄 Duplicate
      </button>

      <button
        onClick={(e) => {
  e.stopPropagation();
  setSelectedProject(project);
  setDeleteOpen(true);
}}
        className="w-full rounded-xl px-3 py-2 text-left text-red-400 hover:bg-red-500/10"
      >
        🗑 Delete
      </button>

    </div>
  )}

</div>

</div>


                 <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">

  🕒

  {new Date(project.created_at).toLocaleDateString()}

</div>
<div className="mt-3 flex items-center gap-2">

  <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />

  <span className="text-xs text-green-400">
    Ready
  </span>

</div>
                  <div
  className="
mt-4
flex
items-center
gap-2
opacity-0
translate-y-2
transition-all
duration-300
group-hover:opacity-100
group-hover:translate-y-0
"
>

  <button
    onClick={(e) => {
      e.stopPropagation();
      router.push(`/projects/${project.id}`);
    }}
    className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium transition hover:bg-blue-700"
  >
    Open
  </button>

  <button
    onClick={(e) => {
      e.stopPropagation();
      navigator.clipboard.writeText(project.id);
      toast.success("Project ID copied");
    }}
    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm transition hover:border-blue-400"
  >
    Copy ID
  </button>

</div>
                </div>

              ))}
              
            </div>
          )
          } 
        </div>
        
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

  <div className="mb-6">
  <h2 className="text-3xl font-black">
    🚀 AI Workspace
  </h2>

  <p className="mt-2 text-gray-400">
    Generate professional content with one click.
  </p>
</div>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

    <button
  onClick={() => router.push("/tools/caption-generator")}
  className="
    group
    relative
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-2
hover:scale-[1.02]
    hover:border-blue-500
    hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]
  "
>
  {/* Glow */}
  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

  <div className="relative z-10">

    <div className="flex items-start justify-between">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-3xl">
        ✍️
      </div>

      <span className="translate-x-0 text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
        →
      </span>

    </div>

    <h3 className="mt-6 text-xl font-bold">
      Caption Generator
    </h3>

    <p className="mt-3 text-gray-400">
      Generate engaging captions for YouTube, Instagram and Shorts in seconds.
    </p>

  </div>
</button>

    <button
  onClick={() => router.push("/tools/title-generator")}
  className="
    group
    relative
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-2
    hover:border-purple-500
    hover:shadow-[0_0_35px_rgba(168,85,247,0.35)]
  "
>
  {/* Purple Glow */}
  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

  <div className="relative z-10">

    <div className="flex items-start justify-between">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/20 text-3xl">
        📝
      </div>

      <span className="translate-x-0 text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
        →
      </span>

    </div>

    <h3 className="mt-6 text-xl font-bold">
      Title Generator
    </h3>

    <p className="mt-3 text-gray-400">
      Generate viral, click-worthy titles optimized for YouTube, Instagram, Shorts and TikTok.
    </p>

  </div>
</button>

    <button
  onClick={() => router.push("/tools/video-idea-generator")}
  className="
    group
    relative
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    bg-gradient-to-br
    from-white/10
    to-white/5
    p-6
    backdrop-blur-xl
    transition-all
    duration-300
    hover:-translate-y-2
hover:scale-[1.02]
    hover:border-green-500
    hover:shadow-[0_0_35px_rgba(34,197,94,0.35)]
  "
>
  {/* Green Glow */}
  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-500/20 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

  <div className="relative z-10">

    <div className="flex items-start justify-between">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/20 text-3xl">
        💡
      </div>

      <span className="translate-x-0 text-2xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
        →
      </span>

    </div>

    <h3 className="mt-6 text-xl font-bold">
      Video Idea Generator
    </h3>

    <p className="mt-3 text-gray-400">
      Discover trending, viral and AI-powered content ideas tailored for YouTube, Shorts, Instagram and TikTok.
    </p>

  </div>
</button>

    <button
  onClick={() => router.push("/upgrade")}
  className="
    group
    relative
    overflow-hidden
    rounded-3xl
    border
    border-yellow-400/30
    bg-gradient-to-br
    from-yellow-500/15
    via-orange-500/10
    to-amber-500/15
    p-6
    transition-all
    duration-500
    hover:-translate-y-2
hover:scale-[1.02]
    hover:border-yellow-400
    hover:shadow-[0_0_45px_rgba(250,204,21,0.45)]
  "
>
  {/* Animated Glow */}
  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-400/20 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

  {/* Shimmer */}
  <div
    className="
      absolute
      inset-0
      -translate-x-full
      bg-gradient-to-r
      from-transparent
      via-white/20
      to-transparent
      transition-transform
      duration-1000
      group-hover:translate-x-full
    "
  />

  <div className="relative z-10">

    <div className="flex items-start justify-between">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/20 text-3xl">
        👑
      </div>

      <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs font-bold text-black">
        BEST VALUE
      </span>

    </div>

    <h3 className="mt-6 text-2xl font-black text-yellow-300">
      CreatorAI Premium
    </h3>

    <p className="mt-3 text-gray-300">
      Unlimited AI generations, premium tools, faster responses and every future feature.
    </p>

    <div className="mt-6 flex items-end gap-2">

      <span className="text-4xl font-black text-white">
        ₹199
      </span>

      <span className="pb-1 text-gray-400">
        /month
      </span>

    </div>

    <div className="mt-6 flex items-center justify-between">

      <span className="text-sm text-yellow-300">
        Unlock Everything
      </span>

      <span className="translate-x-0 text-2xl transition-all duration-300 group-hover:translate-x-1">
        →
      </span>

    </div>

  </div>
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
        ):(
          <div className="space-y-3">

            {items.slice(0, 5).map((item) => (

              <div
                key={item.id}
                onClick={() => router.push(`/projects/${item.project_id}`)}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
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
      {renameProject && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="text-2xl font-bold">
        ✏ Rename Project
      </h2>

      <input
        value={newProjectName}
        onChange={(e) => setNewProjectName(e.target.value)}
        className="mt-6 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-blue-500"
      />

      <div className="mt-8 flex justify-end gap-3">

        <button
          onClick={() => setRenameProject(null)}
          className="rounded-xl border border-white/10 px-5 py-3"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            await supabase
              .from("user_projects")
              .update({
                name: newProjectName,
              })
              .eq("id", renameProject.id);

            toast.success("Project renamed");

            setRenameProject(null);

            loadDashboard();
          }}
          className="rounded-xl bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}

      <CreateProjectModal
  open={openModal}
  onClose={() => setOpenModal(false)}
  onCreated={loadDashboard}
/>

<DeleteProjectModal
  open={deleteOpen}
  onClose={() => {
    setDeleteOpen(false);
    setSelectedProject(null);
  }}
  onConfirm={handleDeleteProject}
  projectName={selectedProject?.name || ""}
/>
{deleteProject && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="text-2xl font-bold">
        Delete Project?
      </h2>

      <p className="mt-3 text-gray-400">
        This action cannot be undone.
      </p>

      <p className="mt-2 font-semibold text-red-400">
        {deleteProject.name}
      </p>

      <div className="mt-8 flex justify-end gap-3">

        <button
          onClick={() => setDeleteProject(null)}
          className="rounded-xl border border-white/10 px-5 py-3"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            try {
  // Delete every AI generation first
  await supabase
    .from("project_items")
    .delete()
    .eq("project_id", deleteProject.id);

  // Then delete the project
  await supabase
    .from("user_projects")
    .delete()
    .eq("id", deleteProject.id);

  toast.success("Project deleted successfully");

  setDeleteProject(null);

  loadDashboard();

} catch (err) {
  console.error(err);

  toast.error("Failed to delete project");
}
          }}
          className="rounded-xl bg-red-600 px-5 py-3 hover:bg-red-700"
        >
          Delete
        </button>
        
      </div>

    </div>

  </div>
)}


    </section>

  );
}