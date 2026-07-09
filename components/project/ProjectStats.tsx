"use client";

import StatsCard from "@/components/StatsCard";

type Props = {
  items: {
    type: string;
    pinned: boolean;
  }[];
};

export default function ProjectStats({ items }: Props) {
  const captions = items.filter(i => i.type === "caption").length;
  const titles = items.filter(i => i.type === "title").length;
  const hooks = items.filter(i => i.type === "hook").length;
  const pinned = items.filter(i => i.pinned).length;

  return (
    <div className="mt-8 grid gap-5 md:grid-cols-4">

      <StatsCard
        title="Captions"
        value={captions}
        icon="✍️"
      />

      <StatsCard
        title="Titles"
        value={titles}
        icon="🎬"
      />

      <StatsCard
        title="Hooks"
        value={hooks}
        icon="🎣"
      />

      <StatsCard
        title="Pinned"
        value={pinned}
        icon="📌"
      />

    </div>
  );
}