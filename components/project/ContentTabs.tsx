"use client";

type Props = {
  active: string;
  setActive: (tab: string) => void;
};

const tabs = [
  { id: "all", label: "📂 All" },
  { id: "caption", label: "✨ Captions" },
  { id: "title", label: "🎬 Titles" },
  { id: "hook", label: "🎣 Hooks" },
  { id: "script", label: "📝 Scripts" },
  { id: "description", label: "📄 Descriptions" },
  { id: "hashtag", label: "#️⃣ Hashtags" },
];

export default function ContentTabs({
  active,
  setActive,
}: Props) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActive(tab.id)}
          className={`rounded-xl px-5 py-2 font-medium transition ${
            active === tab.id
              ? "bg-blue-600 text-white"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}