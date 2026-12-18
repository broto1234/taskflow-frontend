
'use client';

import type { User } from '@/src/types/user';

type UserManagementProps = {
  users: User[];
  onRoleChange: (userId: number, newRole: 'USER' | 'ADMIN') => void;
};

export default function UserManagement({
  users,
  onRoleChange,
}: UserManagementProps) {
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-col gap-2 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            User Management
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage registered TaskFlow users and their permissions.
          </p>
        </div>

        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {users.length} {users.length === 1 ? 'User' : 'Users'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm lg:min-w-175">
          <thead className="bg-slate-50">
            <tr className="text-[10px] uppercase tracking-wider text-slate-500 sm:text-xs">
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="hidden px-6 py-4 font-semibold lg:table-cell">
                Email
              </th>
              <th className="px-6 py-4 font-semibold">Role</th>
              <th className="hidden px-6 py-4 font-semibold lg:table-cell">
                Joined
              </th>
              <th className="px-4 py-4 font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr
                key={user.id}
                className="transition hover:bg-slate-50/80"
              >
                <td className="whitespace-nowrap px-3 py-3 text-xs font-semibold text-slate-800 sm:px-6 sm:py-4 sm:text-sm">
                  {user.name}
                </td>

                <td className="hidden whitespace-nowrap px-6 py-4 text-slate-500 lg:table-cell">
                  {user.email}
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold sm:px-3 sm:text-xs ${
                      user.role === 'ADMIN'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td className="hidden whitespace-nowrap px-6 py-4 text-slate-500 lg:table-cell">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      onRoleChange(
                        user.id,
                        user.role === 'ADMIN' ? 'USER' : 'ADMIN'
                      )
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-[12px] sm:text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {user.role === 'ADMIN' ? 'Make User' : 'Make Admin'}
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-slate-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </section>
  );
}