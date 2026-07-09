import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] md:flex">

      <Sidebar />

      <main className="flex-1 min-w-0 overflow-y-auto p-6 md:p-8">
        {children}
      </main>

    </div>
  );
}