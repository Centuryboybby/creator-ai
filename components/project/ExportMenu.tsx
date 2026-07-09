"use client";

import { useState } from "react";
import toast from "react-hot-toast";

type ProjectItem = {
  type: string;
  content: string;
};

type ExportMenuProps = {
  projectName: string;
  items: ProjectItem[];
  exportPDF: () => void;
};

export default function ExportMenu({
  projectName,
  items,
  exportPDF,
}: ExportMenuProps) {
  const [open, setOpen] = useState(false);

  const exportTXT = () => {
    const text = items
      .map(
        (item) =>
          `${item.type.toUpperCase()}\n\n${item.content}`
      )
      .join("\n\n━━━━━━━━━━━━━━━━━━\n\n");

    const blob = new Blob([text], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName}.txt`;
    a.click();

    URL.revokeObjectURL(url);

    toast.success("TXT downloaded 📄");
  };

  const copyAll = async () => {
    const text = items
      .map(
        (item) =>
          `${item.type.toUpperCase()}\n\n${item.content}`
      )
      .join("\n\n━━━━━━━━━━━━━━━━━━\n\n");

    await navigator.clipboard.writeText(text);

    toast.success("Copied everything 📋");
  };

  return (
    <div className="relative">

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-xl bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-700"
      >
        ⬇ Export
      </button>

      {open && (
        <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#161b22]/95 shadow-2xl backdrop-blur-xl">

          <button
            onClick={() => {
              exportPDF();
              setOpen(false);
            }}
            className="block w-full px-5 py-4 text-left transition hover:bg-white/10"
          >
            📄 Export PDF
          </button>

          <button
            onClick={() => {
              exportTXT();
              setOpen(false);
            }}
            className="block w-full px-5 py-4 text-left transition hover:bg-white/10"
          >
            📝 Export TXT
          </button>

          <button
            onClick={async () => {
              await copyAll();
              setOpen(false);
            }}
            className="block w-full px-5 py-4 text-left transition hover:bg-white/10"
          >
            📋 Copy All
          </button>

        </div>
      )}
    </div>
  );
}