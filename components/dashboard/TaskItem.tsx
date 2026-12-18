
import type { Task, TaskStatus } from '@/src/types/task';

type TaskItemProps = {
  task: Task;
  isEditing: boolean;
  editedTitle: string;
  editedDescription: string;
  onEditedTitleChange: (value: string) => void;
  onEditedDescriptionChange: (value: string) => void;
  onEditSubmit: (taskId: number) => void;
  onCancelEdit: () => void;
  onStatusChange: (taskId: number, status: TaskStatus) => void;
  onStartEditing: (task: Task) => void;
  onDelete: (taskId: number) => void;
};

export default function TaskItem({
  task,
  isEditing,
  editedTitle,
  editedDescription,
  onEditedTitleChange,
  onEditedDescriptionChange,
  onEditSubmit,
  onCancelEdit,
  onStatusChange,
  onStartEditing,
  onDelete,
}: TaskItemProps) {
  const statusStyles: Record<TaskStatus, string> = {
    TODO: 'bg-slate-100 text-slate-700 ring-slate-200',
    IN_PROGRESS: 'bg-blue-50 text-blue-700 ring-blue-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  };

  const statusLabels: Record<TaskStatus, string> = {
    TODO: 'To do',
    IN_PROGRESS: 'In progress',
    COMPLETED: 'Completed',
  };

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:p-5">
      {isEditing ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onEditSubmit(task.id);
          }}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Task title
            </label>
            <input
              value={editedTitle}
              onChange={(event) => onEditedTitleChange(event.target.value)}
              placeholder="Task title"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              value={editedDescription}
              onChange={(event) =>
                onEditedDescriptionChange(event.target.value)
              }
              placeholder="Task description"
              rows={3}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Save changes
            </button>

            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <h3
                className={`wrap-break-word text-base font-semibold ${
                  task.status === 'COMPLETED'
                    ? 'text-slate-400 line-through'
                    : 'text-slate-900'
                }`}
              >
                {task.title}
              </h3>

              {task.description && (
                <p className="mt-2 wrap-break-word text-sm leading-6 text-slate-500">
                  {task.description}
                </p>
              )}
            </div>

            <span
              className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[task.status]}`}
            >
              {statusLabels[task.status]}
            </span>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <select
              value={task.status}
              onChange={(event) =>
                onStatusChange(task.id, event.target.value as TaskStatus)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-auto"
              aria-label={`Status for ${task.title}`}
            >
              <option value="TODO">To do</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="COMPLETED">Completed</option>
            </select>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onStartEditing(task)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:flex-none"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDelete(task.id)}
                className="flex-1 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100 sm:flex-none"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}