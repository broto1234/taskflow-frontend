
'use client';

type AdminSidebarProps = {
  onLogout: () => void;
};

export default function AdminSidebar({
  onLogout,
}: AdminSidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col bg-slate-950 px-4 py-4 text-white sm:px-6 sm:py-6 lg:min-h-screen lg:w-64 lg:px-6 lg:py-8">
      <div>
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          TaskFlow
        </h1>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Administration
        </p>
      </div>

      <nav className="mt-5 flex flex-row gap-2 lg:mt-12 lg:flex-1 lg:flex-col lg:space-y-2">
        <a
          href="#overview"
          className="rounded-xl bg-blue-600 px-3 py-2 text-center text-xs font-medium text-white sm:px-4 sm:py-3 sm:text-sm lg:text-left"
        >
          Overview
        </a>

        <a
          href="#users"
          className="rounded-xl px-3 py-2 text-center text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white sm:px-4 sm:py-3 sm:text-sm lg:text-left"
        >
          User Management
        </a>
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className="mt-4 w-full rounded-xl border border-slate-700 px-3 py-2 text-center text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white sm:px-4 sm:py-3 sm:text-sm lg:mt-0"
      >
        Log out
      </button>
    </aside>
  );
}