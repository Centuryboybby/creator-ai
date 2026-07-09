type ActivityItem = {
  id: string;
  type: string;
  created_at: string;
  pinned?: boolean;
  favorite?: boolean;
};

type Props = {
  items: ActivityItem[];
};

export default function RecentActivity({ items }: Props) {
  const recent = [...items]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 8);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <h2 className="mb-6 text-2xl font-bold text-white">
        🕒 Recent Activity
      </h2>

      <div className="space-y-4">
        {recent.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div>
              <p className="font-semibold text-white">
                {item.type.toUpperCase()} created
              </p>

              <p className="text-sm text-gray-400">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>

            <div className="flex gap-2">
              {item.pinned && (
                <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs text-yellow-300">
                  📌
                </span>
              )}

              {item.favorite && (
                <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs text-amber-300">
                  ⭐
                </span>
              )}
            </div>
          </div>
        ))}

        {recent.length === 0 && (
          <p className="text-center text-gray-500">
            No recent activity.
          </p>
        )}
      </div>
    </div>
  );
}