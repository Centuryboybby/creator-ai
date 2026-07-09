"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Project = {
  id: string;
  name: string;
};

type Props = {
  value: string;
  onChange: (id: string) => void;
};

export default function ProjectSelector({
  value,
  onChange,
}: Props) {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("user_projects")
      .select("id,name")
      .eq("user_id", user.id)
      .order("name");

    setProjects(data || []);
  };

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-gray-700 bg-[#161b22] p-3 text-white"
    >
      <option value="">
        Select a Project
      </option>

      {projects.map((project) => (
        <option key={project.id} value={project.id}>
          {project.name}
        </option>
      ))}
    </select>
  );
}