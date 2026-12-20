'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";
import {
  getAuthenticated,
  getTaskStats,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
} from '@/src/lib/api';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import CreateTaskForm from '@/components/dashboard/CreateTaskForm';
import TaskFilters from '@/components/dashboard/TaskFilters';
import TaskList from '@/components/dashboard/TaskList';
import PaginationComponent from '@/components/dashboard/Pagination';
import { jwtDecode } from 'jwt-decode';
import type { AuthPayload } from '@/src/types/auth';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardStats from '@/components/dashboard/DashboardStats';
import TaskProgress from '@/components/dashboard/TaskProgress';
import type {
  Task,
  Pagination,
  UpdateTaskPayload,
} from '@/src/types/task';

import { connectWebSocket } from '@/src/lib/websocket';

export default function DashboardPage() {
  const [checking, setChecking] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState('');

  const [taskStats, setTaskStats] = useState<{
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    pendingTasks: number;
  } | null>(null);

  const router = useRouter();

  const refreshDashboardRef = useRef<((token: string) => void) | null>(null);
  const socketRef = useRef<{ close: () => void } | null>(null);

  function handleLogout() {
    socketRef.current?.close();
    socketRef.current = null;

    sessionStorage.removeItem('token');
    router.replace('/login');
  }

  const loadTasks = useCallback(async (
    token: string,
    page = 1,
    searchTerm = search,
    selectedStatus = statusFilter,
    selectedSortBy = sortBy,
    selectedSortOrder = sortOrder
  ) => {
    setIsLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '5',
        sortBy: selectedSortBy,
        order: selectedSortOrder,
      });

      if (searchTerm.trim()) {
        params.set('search', searchTerm.trim());
      }

      if (selectedStatus) {
        params.set('status', selectedStatus);
      }

      const { response, data } = await getAuthenticated(
        `/api/tasks?${params.toString()}`,
        token
      );

      if (response.ok) {
        setTasks(data.data.tasks);
        setPagination(data.data.pagination);
        setCurrentPage(page);
      }
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setChecking(false);
      setIsLoading(false);
    }
  }, [search, statusFilter, sortBy, sortOrder]);

  async function loadTaskStats(token: string) {
    try {
      const { response, data } = await getTaskStats(token);

      if (response.ok) {
        setTaskStats(data.data);
      }
    } catch (error) {
      console.error('Failed to load task statistics:', error);
    }
  }

  useEffect(() => {
    refreshDashboardRef.current = (token: string) => {
      void loadTasks(
        token,
        currentPage,
        search,
        statusFilter,
        sortBy,
        sortOrder
      );

      void loadTaskStats(token);
    };
  }, [currentPage, search, statusFilter, sortBy, sortOrder, loadTasks]);

  async function handleStatusChange(
    taskId: number,
    status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED'
  ) {
    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    try {
      const { response, data } = await updateTaskStatus(
        taskId,
        status,
        token
      );

      if (!response.ok) {
        const message = data.message ?? 'Failed to update task status';
        setError(message);
        toast.error(message);
        return;
      }

      setError('');

      if (status === 'COMPLETED') {
        toast.success('Task completed! Great job!');
      } else if (status === 'IN_PROGRESS') {
        toast.success('Task moved to In Progress.');
      } else {
        toast.success('Task moved to To Do.');
      }

      await loadTasks(token);
      await loadTaskStats(token);
    } catch (error) {
      console.error('Failed to update task status:', error);
      setError('Something went wrong while updating the task.');
      toast.error('Something went wrong while updating the task.');
    }
  }

  async function handleEditTask(
    taskId: number,
    payload: UpdateTaskPayload
  ) {
    const trimmedTitle = payload.title.trim();

    if (!trimmedTitle) {
      setError('Task title cannot be empty.');
      return;
    }

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    try {
      const { response, data } = await updateTask(
        taskId,
        {
          title: trimmedTitle,
          description: payload.description.trim(),
        },
        token
      );

      if (!response.ok) {
        const message = data.message ?? 'Failed to update task.';
        setError(message);
        toast.error(message);
        return;
      }

      setError('');
      setEditingTaskId(null);
      setEditedTitle('');
      setEditedDescription('');
      
      toast.success('Task updated successfully!');

      await loadTasks(token);
      await loadTaskStats(token);
    } catch (error) {
      console.error('Failed to edit task:', error);
      setError('Something went wrong while editing the task.');
      toast.error('Something went wrong while editing the task.');
    }
  }
  
  function startEditing(task: Task) {
    setEditingTaskId(task.id);
    setEditedTitle(task.title);
    setEditedDescription(task.description ?? '');
    setError('');
  }

  useEffect(() => {
    const storedToken = sessionStorage.getItem('token');

    if (!storedToken) {
      router.replace('/login');
      return;
    }

    const token = storedToken;

    try {
      const decoded = jwtDecode<AuthPayload>(token);

      if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
        sessionStorage.removeItem('token');
        router.replace('/login');
        return;
      }

      if (decoded.role === 'ADMIN') {
        router.replace('/admin');
        return;
      }

      let ignore = false;

      const socket = connectWebSocket(token, (event) => {
        if (
          event.type === 'task.created' ||
          event.type === 'task.updated' ||
          event.type === 'task.deleted'
        ) {
          refreshDashboardRef.current?.(token);
        }
      });

      socketRef.current = socket;

      async function fetchInitialData() {
        try {
          const [tasksResult, statsResult] = await Promise.all([
            getAuthenticated('/api/tasks?page=1&limit=5', token),
            getTaskStats(token),
          ]);

          if (!ignore) {
            if (tasksResult.response.ok) {
              setTasks(tasksResult.data.data.tasks);
              setPagination(tasksResult.data.data.pagination);
            }

            if (statsResult.response.ok) {
              setTaskStats(statsResult.data.data);
            }
          }
        } catch (error) {
          console.error('Failed to load dashboard data:', error);
        } finally {
          if (!ignore) {
            setChecking(false);
          }
        }
      }

      void fetchInitialData();

      return () => {
        ignore = true;
        socket.close();
      };
    } catch {
      sessionStorage.removeItem('token');
      router.replace('/login');
    }
  }, [router]);

  if (checking) {
    return <p className="p-6">Checking authentication...</p>;
  }

  async function handleCreateTask(
    event: React.SubmitEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError('');

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      toast.error('Please enter a task title.');
      return;
    }

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    setIsCreating(true);

    try {
      const { response, data } = await createTask(
        trimmedTitle,
        token,
        description
      );

      if (!response.ok) {
        const message = data.message ?? 'Failed to create task';
        setError(message);
        toast.error(message);
        return;
      }

      setTitle('');
      setDescription('');

      toast.success('Task created successfully!');

      await loadTasks(token);
    } catch (error) {
      console.error('Failed to create task:', error);
      setError('Something went wrong. Please try again.');
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDeleteTask(taskId: number) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmed) return;

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    try {
      setError('');

      const { response, data } = await deleteTask(taskId, token);

      if (!response.ok) {
        const message = data.message ?? 'Failed to delete task.';
        setError(message);
        toast.error(message);
        return;
      }

      toast.success('Task deleted successfully!');

      await loadTasks(token);
      await loadTaskStats(token);
    } catch (error) {
      console.error('Failed to delete task:', error);
      setError('Something went wrong while deleting the task.');
      toast.error('Something went wrong while deleting the task.');
    }
  }

  const filteredTasks = (tasks ?? []).filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description ?? '').toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === '' || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = pagination?.totalPages ?? 0;

  const paginatedTasks = filteredTasks;

  const totalTasks = taskStats?.totalTasks ?? 0;

  const completedTasks = taskStats?.completedTasks ?? 0;

  const inProgressTasks = taskStats?.inProgressTasks ?? 0;

  const pendingTasks = taskStats?.pendingTasks ?? 0;

  function handleSearchChange(value: string) {
    setSearch(value);
    setCurrentPage(1);

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    void loadTasks(token, 1, value, statusFilter);
  }

  function handleStatusFilterChange(value: string) {
    setStatusFilter(value);
    setCurrentPage(1);

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    void loadTasks(token, 1, search, value);
  }

  function handleSortByChange(value: string) {
    setSortBy(value);
    setCurrentPage(1);

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    void loadTasks(token, 1, search, statusFilter, value, sortOrder);
  }

  function handleSortOrderChange(value: string) {
    setSortOrder(value);
    setCurrentPage(1);

    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    void loadTasks(token, 1, search, statusFilter, sortBy, value);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <DashboardSidebar onLogout={handleLogout} />

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div id="overview">
          <DashboardHeader />
        </div>

        <DashboardStats
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          inProgressTasks={inProgressTasks}
          pendingTasks={pendingTasks}
        />

        <TaskProgress
          completedTasks={completedTasks}
          totalTasks={totalTasks}
        />

        {error && <p className="mt-4 text-red-600">{error}</p>}

        <section id="tasks" className="mt-8">
          <CreateTaskForm
            title={title}
            description={description}
            isCreating={isCreating}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onSubmit={handleCreateTask}
          />

          <TaskFilters
            search={search}
            statusFilter={statusFilter}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSearchChange={handleSearchChange}
            onStatusFilterChange={handleStatusFilterChange}
            onSortByChange={handleSortByChange}
            onSortOrderChange={handleSortOrderChange}
          />

          <div className="mt-6">
            <TaskList
              tasks={paginatedTasks}
              isLoading={isLoading}
              editingTaskId={editingTaskId}
              editedTitle={editedTitle}
              editedDescription={editedDescription}
              onEditedTitleChange={setEditedTitle}
              onEditedDescriptionChange={setEditedDescription}
              onEditSubmit={(taskId) =>
                handleEditTask(taskId, {
                  title: editedTitle,
                  description: editedDescription,
                })
              }
              onCancelEdit={() => setEditingTaskId(null)}
              onStatusChange={handleStatusChange}
              onStartEditing={startEditing}
              onDelete={handleDeleteTask}
            />

            {tasks !== null && filteredTasks.length > 0 && (
              <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                totalTasks={pagination?.total ?? 0}
                onPrevious={() => {
                  const token = sessionStorage.getItem('token');

                  if (token) {
                    void loadTasks(token, currentPage - 1);
                  }
                }}
                onNext={() => {
                  const token = sessionStorage.getItem('token');

                  if (token) {
                    void loadTasks(token, currentPage + 1);
                  }
                }}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}