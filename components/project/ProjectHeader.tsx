import ExportMenu from "./ExportMenu";

type ProjectItem = {
  id: string;
  project_id: string;
  type: string;
  content: string;
  created_at: string;
  pinned: boolean;
  favorite: boolean;
};

type Props = {
  projectName: string;
  createdAt: string;
  items: ProjectItem[];
  exportPDF: () => void;
};

export default function ProjectHeader({
  projectName,
  createdAt,
  items,
  exportPDF,
}: Props) {
  return (
    <div className="mb-10">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-4xl font-bold">
            📁 {projectName}
          </h1>

          <p className="mt-2 text-gray-400">
            Created on {createdAt}
          </p>
        </div>

        <ExportMenu
          projectName={projectName}
          items={items}
          exportPDF={exportPDF}
        />

      </div>

    </div>
  );
}