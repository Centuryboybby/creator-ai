import dynamic from "next/dynamic";

const RealDashboard = dynamic(
  () => import("./dashboard/RealDashboard"),
  {
    loading: () => (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    ),
  }
);

export default function DashboardPreview() {
  return <RealDashboard />;
}