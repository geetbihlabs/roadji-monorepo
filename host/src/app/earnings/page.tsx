'use client';
import { useState, useEffect } from 'react';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Wallet, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function EarningsPage() {
  const [data, setData] = useState<any>(null);
  const [earnings, setEarnings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/earnings/host/summary'),
      api.get('/earnings/host'),
    ]).then(([sumRes, ernRes]) => {
      setData(sumRes.data); setEarnings(ernRes.data.earnings || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Gross', value: formatCurrency(data?.totalGross || 0), icon: Wallet, color: 'bg-green-100 text-green-600' },
    { label: 'Total Platform Fees', value: formatCurrency(data?.totalFees || 0), icon: Clock, color: 'bg-amber-100 text-amber-600' },
    { label: 'Net Earnings', value: formatCurrency(data?.totalNet || 0), icon: TrendingUp, color: 'bg-blue-100 text-blue-600' },
    { label: 'Credited', value: formatCurrency(data?.byStatus?.find((s: any) => s._id === 'credited')?.amount || 0), icon: CheckCircle, color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/earnings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-2">Earnings</h1>
        <p className="text-muted-foreground mb-8">Track your revenue and payouts</p>

        {loading ? <div className="space-y-4">{Array.from({length: 4}).map((_,i) => <div key={i} className="h-24 bg-white rounded-xl animate-pulse" />)}</div> : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map(s => (
                <div key={s.label} className="bg-white p-6 rounded-2xl border shadow-sm">
                  <div className={`inline-flex p-3 rounded-xl mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
                  <div className="font-sora text-2xl font-bold">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl border shadow-sm">
                <h2 className="font-sora text-lg font-semibold mb-4">Monthly Earnings</h2>
                {data?.monthly?.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={data.monthly.map((m: any) => ({ month: m._id, earnings: m.earnings }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v/1000}k`} />
                      <Tooltip formatter={(v: number) => formatCurrency(v)} />
                      <Line type="monotone" dataKey="earnings" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : <div className="h-[200px] flex items-center justify-center text-muted-foreground">No data yet</div>}
              </div>

              <div className="bg-white p-6 rounded-2xl border shadow-sm">
                <h2 className="font-sora text-lg font-semibold mb-4">Earnings History</h2>
                <div className="space-y-3 max-h-[240px] overflow-y-auto">
                  {earnings.map(e => (
                    <div key={e._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <div className="text-sm font-medium">Booking #{e.bookingId?.slice(-6)}</div>
                        <div className="text-xs text-muted-foreground">{new Date(e.createdAt).toLocaleDateString('en-IN')}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">+{formatCurrency(e.netAmount)}</div>
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${e.status === 'credited' ? 'bg-green-100 text-green-700' : e.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>{e.status}</span>
                      </div>
                    </div>
                  ))}
                  {earnings.length === 0 && <div className="text-center py-8 text-muted-foreground">No earnings yet</div>}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}