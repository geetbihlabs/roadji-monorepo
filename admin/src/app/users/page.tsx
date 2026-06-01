'use client';
import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { api } from '@/lib/api';
import { formatDate } from '@/lib/utils';

const roleColors: Record<string, string> = {
  CUSTOMER: 'bg-blue-100 text-blue-700',
  HOST: 'bg-green-100 text-green-700',
  ADMIN: 'bg-purple-100 text-purple-700',
};

export default function UsersPage() {
  const [data, setData] = useState<any>({ users: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (roleFilter) params.set('role', roleFilter);
    if (search) params.set('search', search);
    api.get(`/users?${params.toString()}`).then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [roleFilter, search]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/users" />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="font-sora text-3xl font-bold">Users</h1><p className="text-muted-foreground">{data.total} total users</p></div>
        </div>

        <div className="flex gap-3 mb-6">
          {['', 'CUSTOMER', 'HOST', 'ADMIN'].map(r => (
            <button key={r} onClick={() => setRoleFilter(r)}
              className={`px-4 py-2 rounded-xl text-sm font-medium ${roleFilter === r ? 'bg-green-600 text-white' : 'bg-white border text-zinc-600 hover:bg-gray-50'}`}>
              {r === '' ? 'All' : r.charAt(0) + r.slice(1).toLowerCase()}
            </button>
          ))}
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
            className="flex-1 px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Name</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Email</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Phone</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Role</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.users.map((u: any) => (
                <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-semibold text-sm">{u.name.charAt(0).toUpperCase()}</div><span className="font-medium">{u.name}</span></div></td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{u.email}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{u.phone}</td>
                  <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${roleColors[u.role] || 'bg-gray-100'}`}>{u.role}</span></td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && data.users.length === 0 && <div className="text-center py-16 text-muted-foreground">No users found</div>}
        </div>
      </main>
    </div>
  );
}