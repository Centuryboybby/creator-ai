"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
  users: 0,
  premium: 0,
  projects: 0,
  content: 0,
  generations: 0,
});

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
  try {
    const session = await supabase.auth.getSession();

    const token = session.data.session?.access_token;

    if (!token) return;

    const res = await fetch("/api/admin/status", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error("Failed to load admin status");
    }

    const data = await res.json();

    setStats(data);
  } catch (err) {
    console.error(err);
  }
}

  return (
    <main className="min-h-screen bg-[#0d1117] p-10 text-white">
      <h1 className="mb-10 text-4xl font-black">
        👑 CreatorAI Admin
      </h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <Card title="Users" value={stats.users} emoji="👥" />

        <Card title="Premium" value={stats.premium} emoji="💎" />

        <Card title="Projects" value={stats.projects} emoji="📁" />

        <Card title="AI Content" value={stats.content} emoji="🚀" />

      </div>
    </main>
  );
}

function Card({
  title,
  value,
  emoji,
}: {
  title: string;
  value: number;
  emoji: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-5xl">{emoji}</div>

      <h2 className="mt-4 text-gray-400">
        {title}
      </h2>

      <p className="mt-2 text-5xl font-black">
        {value}
      </p>
    </div>
  );
}