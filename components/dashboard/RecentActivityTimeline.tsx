"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Activity = {
  id: string;
  type: string;
  content: string;
  created_at: string;
  user_projects?: {
    name: string;
  };
};

export default function RecentActivityTimeline() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    loadActivity();
  }, []);

  async function loadActivity() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("project_items")
      .select(`
        *,
        user_projects(name)
      `)
      .order("created_at", { ascending: false })
      .limit(8);

    setActivities(data || []);
  }

  return (
    <div className="mt-12">
      <h2 className="mb-6 text-3xl font-bold">
        🕒 Recent Activity
      </h2>

      <div className="space-y-4">

        {activities.map((item) => (

          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >

            <div className="font-semibold text-blue-400">
              {item.type.toUpperCase()}
            </div>

            <p className="mt-2 line-clamp-2">
              {item.content}
            </p>

            <p className="mt-3 text-sm text-gray-400">
              📁 {item.user_projects?.name ?? "Unknown Project"}
            </p>

          </div>

        ))}

      </div>
    </div>
  );
}