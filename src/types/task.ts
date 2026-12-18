export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED';

export type Task = {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type UpdateTaskPayload = {
  title: string;
  description: string;
};