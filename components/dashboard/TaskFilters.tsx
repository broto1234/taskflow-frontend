
type TaskFiltersProps = {
  search: string;
  statusFilter: string;
  sortBy: string;
  sortOrder: string;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onSortByChange: (value: string) => void;
  onSortOrderChange: (value: string) => void;
};

const controlClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

export default function TaskFilters({
  search,
  statusFilter,
  sortBy,
  sortOrder,
  onSearchChange,
  onStatusFilterChange,
  onSortByChange,
  onSortOrderChange,
}: TaskFiltersProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-900">
          Find your tasks
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Search, filter and organize your work.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="sm:col-span-2 xl:col-span-1">
          <label
            htmlFor="task-search"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Search
          </label>
          <input
            id="task-search"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className={controlClass}
          />
        </div>

        <div>
          <label
            htmlFor="task-status-filter"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Status
          </label>
          <select
            id="task-status-filter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className={controlClass}
          >
            <option value="">All statuses</option>
            <option value="TODO">To do</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="task-sort-by"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Sort by
          </label>
          <select
            id="task-sort-by"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className={controlClass}
          >
            <option value="createdAt">Date created</option>
            <option value="updatedAt">Last updated</option>
            <option value="title">Title</option>
            <option value="status">Status</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="task-sort-order"
            className="mb-1.5 block text-xs font-semibold text-slate-600"
          >
            Sort order
          </label>
          <select
            id="task-sort-order"
            value={sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value)}
            className={controlClass}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>
    </section>
  );
}