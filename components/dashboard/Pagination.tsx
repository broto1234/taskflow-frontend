
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  totalTasks: number;
  onPrevious: () => void;
  onNext: () => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  totalTasks,
  onPrevious,
  onNext,
}: PaginationProps) {
  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:px-5">
      <p className="text-sm text-slate-500">
        Page{' '}
        <span className="font-semibold text-slate-900">
          {currentPage}
        </span>{' '}
        of{' '}
        <span className="font-semibold text-slate-900">
          {totalPages}
        </span>
        <span className="mx-2 text-slate-300">|</span>
        {totalTasks} total tasks
      </p>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentPage === 1}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-700 sm:flex-none"
        >
          ← Previous
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentPage >= totalPages}
          className="flex-1 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none sm:flex-none"
        >
          Next →
        </button>
      </div>
    </div>
  );
}