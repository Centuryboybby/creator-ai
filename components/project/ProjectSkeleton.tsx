export default function ProjectSkeleton() {
  return (
    <div className="animate-pulse space-y-6">

      <div className="h-10 w-72 rounded-xl bg-white/10" />

      <div className="h-5 w-48 rounded-lg bg-white/10" />

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="mb-6 h-8 w-56 rounded-xl bg-white/10" />

        <div className="h-40 rounded-2xl bg-white/10" />

        <div className="mt-6 flex gap-4">
          <div className="h-12 w-44 rounded-xl bg-white/10" />
          <div className="h-12 w-40 rounded-xl bg-white/10" />
        </div>
      </div>

      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <div className="mb-4 h-6 w-32 rounded-lg bg-white/10" />

          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-white/10" />
            <div className="h-4 w-5/6 rounded bg-white/10" />
            <div className="h-4 w-2/3 rounded bg-white/10" />
          </div>

          <div className="mt-6 flex gap-3">
            <div className="h-10 w-24 rounded-lg bg-white/10" />
            <div className="h-10 w-24 rounded-lg bg-white/10" />
            <div className="h-10 w-24 rounded-lg bg-white/10" />
            <div className="h-10 w-24 rounded-lg bg-white/10" />
          </div>
        </div>
      ))}

    </div>
  );
}