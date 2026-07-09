import { supabase } from "./supabase";
import toast from "react-hot-toast";

type SaveParams = {
  projectId: string;
  type:
    | "caption"
    | "title"
    | "hook"
    | "script"
    | "description"
    | "hashtag";
  content: string;
};

export async function saveToProject({
  projectId,
  type,
  content,
}: SaveParams) {
  if (!projectId) return;

  const { error } = await supabase
    .from("project_items")
    .insert({
      project_id: projectId,
      type,
      content,
    });

  if (error) {
    toast.error("Couldn't save to project.");
    throw error;
  }

  toast.success("Saved to project 📁");
}