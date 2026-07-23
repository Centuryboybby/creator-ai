"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import VideoScriptGenerator from "@/components/project/VideoScriptGenerator";
import ProjectContentList from "@/components/project/ProjectContentList";
import EditContentModal from "@/components/project/EditContentModal";
import ProjectHeader from "@/components/project/ProjectHeader";
import ProjectSkeleton from "@/components/project/ProjectSkeleton";
import RecentActivity from "@/components/project/RecentActivity";
import ExportMenu from "@/components/project/ExportMenu";
import ProjectStats from "@/components/project/ProjectStats";
import ContentTabs from "@/components/project/ContentTabs";
import { supabase } from "@/lib/supabase";
import dynamic from "next/dynamic";

const ProjectAIWorkspace = dynamic(
  () => import("@/components/project/ProjectAIWorkspace"),
  {
    ssr: false,
    loading: () => (
      <div className="h-60 animate-pulse rounded-3xl bg-white/5" />
    ),
  }
);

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

export default function ProjectPage() {
  const params = useParams();
  const id = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<ProjectItem | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  async function loadProject() {
    const { data, error } = await supabase
      .from("user_projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      setLoading(false);
      return;
    }

    setProject(data);

    const { data: projectItems } = await supabase
      .from("project_items")
      .select("*")
      .eq("project_id", id)
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false });

    setItems(projectItems || []);
    setLoading(false);
  }

  useEffect(() => {
    if (id) {
      loadProject();
    }
  }, [id]);

  async function copyItem(text: string) {
    await navigator.clipboard.writeText(text);
    toast.success("Copied!");
  }

  async function togglePin(item: ProjectItem) {
    const { error } = await supabase
      .from("project_items")
      .update({ pinned: !item.pinned })
      .eq("id", item.id);

    if (error) {
      toast.error("Failed to update pin.");
      return;
    }

    setItems((prev) =>
      prev
        .map((i) =>
          i.id === item.id ? { ...i, pinned: !i.pinned } : i
        )
        .sort((a, b) => {
          if (a.pinned === b.pinned) {
            return (
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
            );
          }
          return a.pinned ? -1 : 1;
        })
    );

    toast.success(item.pinned ? "Unpinned 📌" : "Pinned ⭐");
  }

  async function toggleFavorite(item: ProjectItem) {
    const { error } = await supabase
      .from("project_items")
      .update({ favorite: !item.favorite })
      .eq("id", item.id);

    if (error) {
      toast.error("Failed to update favorite.");
      return;
    }

    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, favorite: !i.favorite } : i
      )
    );

    toast.success(
      !item.favorite ? "Added to favorites ⭐" : "Removed from favorites"
    );
  }

  async function exportPDF() {
  const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text(project?.name || "Project", 20, 20);

    let y = 40;

    items.forEach((item) => {
      doc.setFontSize(16);
      doc.text(item.type.toUpperCase(), 20, y);
      y += 8;
      doc.setFontSize(11);

      const lines = doc.splitTextToSize(item.content, 170);
      doc.text(lines, 20, y);

      y += lines.length * 6 + 12;

      if (y > 260) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save(`${project?.name || "project"}.pdf`);
  }

  async function saveEdit() {
    if (!editingItem) return;

    setSavingEdit(true);

    const { error } = await supabase
      .from("project_items")
      .update({ content: editedContent })
      .eq("id", editingItem.id);

    if (error) {
      toast.error("Failed to update.");
      setSavingEdit(false);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.id === editingItem.id
          ? { ...item, content: editedContent }
          : item
      )
    );

    toast.success("Updated successfully ✨");
    setEditingItem(null);
    setEditedContent("");
    setSavingEdit(false);
  }

  async function deleteItem(id: string) {
    const { error } = await supabase
      .from("project_items")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("Delete failed");
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Deleted");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0d1117] text-white">
        <div className="mx-auto max-w-7xl p-8">
          <div className="mb-10">
            <ProjectSkeleton />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:px-8">
        <ProjectHeader
  projectId={id}
  projectName={project?.name || "Untitled Project"}
          createdAt={
            project
              ? new Date(project.created_at).toLocaleDateString()
              : "N/A"
          }
          items={items}
          exportPDF={exportPDF}
        />

        <ProjectAIWorkspace projectId={id} onContentCreated={loadProject} />

        <div className="mt-6">
  <VideoScriptGenerator />
</div>

        <div className="my-10" />

        <ProjectStats items={items} />

        <div className="my-10" />

        <ContentTabs active={activeTab} setActive={setActiveTab} />

        <div className="mt-10 space-y-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-2xl font-bold sm:text-3xl">AI Content</h2>
            <p className="text-sm text-gray-400">
              Latest AI Generations
            </p>
          </div>

          <ProjectContentList
            items={items}
            activeTab={activeTab}
            onCopy={copyItem}
            onPin={togglePin}
            onFavorite={toggleFavorite}
            onEdit={(item) => {
              setEditingItem(item);
              setEditedContent(item.content);
            }}
            onDelete={deleteItem}
          />

          <EditContentModal
            open={!!editingItem}
            content={editedContent}
            saving={savingEdit}
            onChange={setEditedContent}
            onClose={() => setEditingItem(null)}
            onSave={saveEdit}
          />

          <section className="mt-10">
            <RecentActivity items={items} />
          </section>
        </div>
      </div>
    </main>
  );
}
