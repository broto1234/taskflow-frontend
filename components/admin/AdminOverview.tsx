
'use client';

import type { AdminStats } from '@/src/types/admin';

type AdminOverviewProps = {
  stats: AdminStats;
};

export default function AdminOverview({
  stats,
}: AdminOverviewProps) {
  const cards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: '👥',
      iconBg: 'bg-blue-50',
      accent: 'border-l-blue-500',
    },
    {
      title: 'Administrators',
      value: stats.adminUsers,
      icon: '🛡️',
      iconBg: 'bg-purple-50',
      accent: 'border-l-purple-500',
    },
    {
      title: 'Regular Users',
      value: stats.regularUsers,
      icon: '👤',
      iconBg: 'bg-emerald-50',
      accent: 'border-l-emerald-500',
    },
    {
      title: 'Total Tasks',
      value: stats.totalTasks,
      icon: '📋',
      iconBg: 'bg-orange-50',
      accent: 'border-l-orange-500',
    },
  ];

  return (
    <section className="mt-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Platform Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          A snapshot of your TaskFlow platform.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl border border-slate-100 border-l-4 ${card.accent} bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {card.title}
              </p>

              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${card.iconBg}`}>
                {card.icon}
              </span>
            </div>

            <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
              {card.value.toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Current platform total
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}