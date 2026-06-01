'use client';
import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, TrendingUp, Percent } from 'lucide-react';

export default function AdminEarningsPage() {
  const [stats, setStats] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/earnings/admin').then(r => { setStats(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/earnings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-8">Platform Earnings</h1>

        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <DollarSign className="w-8 h-8 text-green-600 mb-4" />
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : formatCurrency(stats.totalGross || 0)}</div>
            <div className="text-sm text-muted-foreground">Total Gross Revenue</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <Percent className="w-8 h-8 text-amber-600 mb-4" />
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : formatCurrency(stats.totalFees || 0)}</div>
            <div className="text-sm text-muted-foreground">Platform Fees (10%)</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <TrendingUp className="w-8 h-8 text-blue-600 mb-4" />
            <div className="font-sora text-3xl font-bold mb-1">{loading ? '...' : stats.count || 0}</div>
            <div className="text-sm text-muted-foreground">Total Bookings</div>
          </div>
        </div>
      </main>
    </div>
  );
}