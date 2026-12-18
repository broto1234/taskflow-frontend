type TaskProgressProps = {
  completedTasks: number;
  totalTasks: number;
};

export default function TaskProgress({
  completedTasks,
  totalTasks,
}: TaskProgressProps) {

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Overall Progress
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track how much of your work you&apos;ve completed.
          </p>
        </div>

        <span className="text-2xl font-bold text-blue-600">
          {completionRate}%
        </span>
      </div>

      <div
        className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Task completion progress"
        aria-valuenow={completionRate}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-blue-500 to-indigo-600 transition-all duration-500"
          style={{ width: `${completionRate}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-500">
        <span className="font-semibold text-slate-900">
          {completedTasks}
        </span>{' '}
        of{' '}
        <span className="font-semibold text-slate-900">
          {totalTasks}
        </span>{' '}
        tasks completed
      </p>
    </section>
  );
}