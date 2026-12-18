
type DashboardStatsProps = {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingTasks: number;
};

export default function DashboardStats({
  totalTasks,
  completedTasks,
  inProgressTasks,
  pendingTasks,
}: DashboardStatsProps) {
  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      color: 'border-blue-500',
      background: 'bg-blue-50',
    },
    {
      label: 'Completed',
      value: completedTasks,
      color: 'border-emerald-500',
      background: 'bg-emerald-50',
    },
    {
      label: 'In Progress',
      value: inProgressTasks,
      color: 'border-amber-500',
      background: 'bg-amber-50',
    },
    {
      label: 'Pending',
      value: pendingTasks,
      color: 'border-purple-500',
      background: 'bg-purple-50',
    },
  ];

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-2xl border-l-4 ${stat.color} ${stat.background} p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
        >
          <p className="text-sm font-medium text-slate-500">
            {stat.label}
          </p>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {stat.value}
          </p>
        </div>
      ))}
    </section>
  );
}