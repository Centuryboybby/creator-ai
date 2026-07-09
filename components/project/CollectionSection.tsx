"use client";

import { useState } from "react";

type ProjectItem = {
  id: string;
  type: string;
  content: string;
  pinned: boolean;
  favorite: boolean;
};

type Props = {
  title: string;
  items: ProjectItem[];
  children: React.ReactNode;
};

export default function CollectionSection({
  title,
  items,
  children,
}: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white/5">

      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-5 transition hover:bg-white/10"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">
            {open ? "📂" : "📁"}
          </span>

          <h2 className="text-xl font-bold">
            {title}
          </h2>
        </div>

        <span className="rounded-full bg-blue-600 px-3 py-1 text-sm">
          {items.length}
        </span>
      </button>

      {open && (
        <div className="border-t border-white/10 p-6">
          {children}
        </div>
      )}

    </div>
  );
}