import type { Task, TaskStatus } from '@/src/types/task';
import TaskItem from './TaskItem';

type TaskListProps = {
  tasks: Task[] | null;
  isLoading: boolean;
  editingTaskId: number | null;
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

export default function TaskList({
  tasks,
  isLoading,
  editingTaskId,
  editedTitle,
  editedDescription,
  onEditedTitleChange,
  onEditedDescriptionChange,
  onEditSubmit,
  onCancelEdit,
  onStatusChange,
  onStartEditing,
  onDelete,
}: TaskListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Your Tasks
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and track your daily work.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
          {tasks?.length ?? 0} shown
        </span>
      </div>

      {isLoading || tasks === null ? (
        <div className="py-12 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          <p className="mt-3 text-sm text-slate-500">
            Loading your tasks...
          </p>
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-600">
            ✓
          </div>

          <h3 className="mt-4 font-semibold text-slate-900">
            No tasks found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
            There are no tasks to display right now. Create a new task or
            adjust your search and filters.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              isEditing={editingTaskId === task.id}
              editedTitle={editedTitle}
              editedDescription={editedDescription}
              onEditedTitleChange={onEditedTitleChange}
              onEditedDescriptionChange={onEditedDescriptionChange}
              onEditSubmit={onEditSubmit}
              onCancelEdit={onCancelEdit}
              onStatusChange={onStatusChange}
              onStartEditing={onStartEditing}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}