'use client';
import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Users, Car, CalendarCheck, DollarSign } from 'lucide-react';

export default function OverviewPage() {
  const [stats, setStats] = useState<any>({ users: 0, vehicles: 0, bookings: 0, earnings: { totalGross: 0, totalFees: 0, count: 0 } });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users?limit=1').catch(() => ({ data: { total: 0 } })),
      api.get('/vehicles?limit=1').catch(() => ({ data: { total: 0 } })),
      api.get('/bookings/all?limit=1').catch(() => ({ data: { total: 0 } })),
      api.get('/earnings/admin').catch(() => ({ data: {} })),
    ]).then(([u, v, b, e]) => {
      setStats({ users: u.data.total || 0, vehicles: v.data.total || 0, bookings: b.data.total || 0, earnings: e.data });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/overview" />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-sora text-3xl font-bold">Overview</h1>
          <p className="text-muted-foreground">Platform statistics and performance</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl w-fit mb-4"><Users className="w-6 h-6" /></div>
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : stats.users}</div>
            <div className="text-sm text-muted-foreground">Total Users</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl w-fit mb-4"><Car className="w-6 h-6" /></div>
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : stats.vehicles}</div>
            <div className="text-sm text-muted-foreground">Total Vehicles</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl w-fit mb-4"><CalendarCheck className="w-6 h-6" /></div>
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : stats.bookings}</div>
            <div className="text-sm text-muted-foreground">Total Bookings</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl w-fit mb-4"><DollarSign className="w-6 h-6" /></div>
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : formatCurrency(stats.earnings?.totalGross || 0)}</div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h2 className="font-sora text-lg font-semibold mb-4">Platform Summary</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <span className="text-sm font-medium">Platform Fees Collected</span>
                <span className="font-sora text-lg font-bold text-green-600">{formatCurrency(stats.earnings?.totalFees || 0)}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <span className="text-sm font-medium">Total Bookings</span>
                <span className="font-sora text-lg font-bold">{stats.bookings}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <span className="text-sm font-medium">Average Transaction</span>
                <span className="font-sora text-lg font-bold">{stats.bookings > 0 ? formatCurrency((stats.earnings?.totalGross || 0) / stats.bookings) : formatCurrency(0)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h2 className="font-sora text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {[{ label: 'Manage Users', href: '/users', desc: 'View and manage user accounts' }, { label: 'Manage Vehicles', href: '/vehicles', desc: 'Review vehicle listings' }, { label: 'View Bookings', href: '/bookings', desc: 'Monitor all booking activity' }, { label: 'Earnings', href: '/earnings', desc: 'Platform earnings and payouts' }].map(a => (
                <a key={a.href} href={a.href} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div><div className="font-medium">{a.label}</div><div className="text-xs text-muted-foreground">{a.desc}</div></div>
                  <span className="text-green-600">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}