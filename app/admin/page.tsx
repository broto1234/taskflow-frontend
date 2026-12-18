'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import type { AuthPayload } from '@/src/types/auth';
import {
  getAuthenticated,
  updateUserRole,
} from '@/src/lib/api';
import type { User } from '@/src/types/user';
import UserManagement from '@/components/admin/UserManagement';
import AdminOverview from '@/components/admin/AdminOverview';
import type { AdminStats } from '@/src/types/admin';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { toast } from 'sonner';


export default function AdminPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);

  async function handleRoleChange(
    userId: number,
    newRole: 'USER' | 'ADMIN'
  ) {
    const token = sessionStorage.getItem('token');

    if (!token) {
      toast.error('Authentication required. Please log in again.');
      router.replace('/login');
      return;
    }

    try {
      const { response, data } = await updateUserRole(
        userId,
        newRole,
        token
      );

      if (!response.ok) {
        toast.error(data.message || 'Failed to update user role.');
        return;
      }

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === userId ? data.data : user
        )
      );

      toast.success('User role updated successfully!');
    } catch (error) {
      console.error('Failed to update user role:', error);
      toast.error('Something went wrong while updating the user role.');
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('token');
    router.replace('/login');
  }

  useEffect(() => {
    const token = sessionStorage.getItem('token');

    if (!token) {
      router.replace('/login');
      return;
    }

    const authToken = token;

    try {
      const decoded = jwtDecode<AuthPayload>(token);

      if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
        sessionStorage.removeItem('token');
        router.replace('/login');
        return;
      }

      if (decoded.role !== 'ADMIN') {
        router.replace('/dashboard');
        return;
      }

      async function loadUsers() {
        try {
          const { response, data } = await getAuthenticated(
            '/api/users',
            authToken
          );

          if (response.ok) {
            setUsers(data.data);
          } else {
            console.error('Failed to fetch users:', data.message);
          }
        } catch (error) {
          console.error('Failed to load users:', error);
        } finally {
          setChecking(false);
        }
      }

      async function loadStats() {
        try {
          const { response, data } = await getAuthenticated(
            '/api/admin/stats',
            authToken
          );

          if (response.ok) {
            setStats(data.data);
          } else {
            console.error('Failed to fetch admin stats:', data.message);
          }
        } catch (error) {
          console.error('Failed to load admin stats:', error);
        }
      }

      void loadUsers();
      void loadStats();
    } catch (error) {
      console.error('Admin authentication error:', error);
      sessionStorage.removeItem('authToken');
      router.replace('/login');
    }
  }, [router]);

  if (checking) {
    return <p className="p-6">Checking authorization...</p>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <AdminSidebar onLogout={handleLogout} />
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">
              Administration
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Dashboard Overview
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Here&apos;s what&apos;s happening with TaskFlow.
            </p>
          </div>

          <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
            Administrator
          </span>
        </div>

        <div id="overview">
          {stats && <AdminOverview stats={stats} />}
        </div>

        <div id="users">
          <UserManagement
            users={users}
            onRoleChange={handleRoleChange}
          />
        </div>
      </main>
    </div>
  );
}