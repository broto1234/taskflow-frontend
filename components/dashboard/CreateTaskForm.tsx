
type CreateTaskFormProps = {
  title: string;
  description: string;
  isCreating: boolean;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
};

export default function CreateTaskForm({
  title,
  description,
  isCreating,
  onTitleChange,
  onDescriptionChange,
  onSubmit,
}: CreateTaskFormProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold text-blue-600">
          QUICK ACTION
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Create a new task
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Add something you want to accomplish.
        </p>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Task title
          </label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g. Finish project documentation"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Description <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="task-description"
            placeholder="Add some details about this task..."
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            rows={3}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isCreating}
            className="w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {isCreating ? 'Adding task...' : '+ Add task'}
          </button>
        </div>
      </form>
    </section>
  );
}