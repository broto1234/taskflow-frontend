
'use client';

type DashboardSidebarProps = {
  onLogout: () => void;
};

export default function DashboardSidebar({
  onLogout,
}: DashboardSidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-slate-950 px-5 py-5 text-white sm:px-6 lg:min-h-screen lg:w-64 lg:px-6 lg:py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          TaskFlow
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Personal Workspace
        </p>
      </div>

      <nav className="mt-8 flex gap-2 lg:mt-12 lg:flex-1 lg:flex-col">
        <a
          href="#overview"
          className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white"
        >
          Overview
        </a>

        <a
          href="#tasks"
          className="rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          My Tasks
        </a>
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className="mt-5 rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white lg:mt-0"
      >
        Log out
      </button>
    </aside>
  );
}