'use client';
import { useState, useEffect } from 'react';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, CalendarCheck, Wallet, TrendingUp, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface StatCardProps { label: string; value: string; icon: any; trend?: string; color: string; }

const StatCard = ({ label, value, icon: Icon, trend, color }: StatCardProps) => (
  <div className="bg-white p-6 rounded-2xl border shadow-sm">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl ${color}`}><Icon className="w-5 h-5" /></div>
      {trend && <span className="text-xs font-medium text-green-600 flex items-center gap-1"><ArrowUpRight className="w-3 h-3" />{trend}</span>}
    </div>
    <div className="font-sora text-2xl font-bold mb-1">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

export default function DashboardPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [earnings, setEarnings] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/vehicles/host/my'),
      api.get('/bookings/host'),
      api.get('/earnings/host/summary').catch(() => ({ data: {} })),
    ]).then(([vRes, bRes, eRes]) => {
      setVehicles(vRes.data); setBookings(bRes.data); setEarnings(eRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const totalRevenue = earnings?.totalNet || 0;
  const activeBookings = bookings.filter(b => ['pending', 'confirmed', 'ongoing'].includes(b.status)).length;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/dashboard" />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-sora text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your overview.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Vehicles" value={vehicles.length.toString()} icon={Car} color="bg-green-100 text-green-600" />
          <StatCard label="Total Bookings" value={bookings.length.toString()} icon={CalendarCheck} color="bg-blue-100 text-blue-600" />
          <StatCard label="Total Earnings" value={formatCurrency(totalRevenue)} icon={Wallet} trend="+12%" color="bg-amber-100 text-amber-600" />
          <StatCard label="Active Bookings" value={activeBookings.toString()} icon={TrendingUp} color="bg-purple-100 text-purple-600" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Earnings Chart */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h2 className="font-sora text-lg font-semibold mb-4">Earnings Overview</h2>
            {earnings?.monthly?.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={earnings.monthly.map((m: any) => ({ month: m._id, earnings: m.earnings }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v/1000}k`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Line type="monotone" dataKey="earnings" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-muted-foreground">No earnings data yet</div>
            )}
          </div>

          {/* Recent Bookings */}
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-sora text-lg font-semibold">Recent Bookings</h2>
              <Link href="/bookings" className="text-sm text-green-600 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {bookings.slice(0, 5).map(b => (
                <div key={b._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <div className="font-medium text-sm">{b.vehicleId?.title}</div>
                    <div className="text-xs text-muted-foreground">{b.customerId?.name || 'Customer'}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">{formatCurrency(b.totalPrice)}</div>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${ { pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-blue-100 text-blue-700', ongoing: 'bg-green-100 text-green-700', completed: 'bg-gray-100 text-gray-600', cancelled: 'bg-red-100 text-red-700' }[b.status] || 'bg-gray-100'}`}>{b.status}</span>
                  </div>
                </div>
              ))}
              {bookings.length === 0 && <div className="text-center py-8 text-muted-foreground">No bookings yet</div>}
            </div>
          </div>
        </div>

        {/* Vehicles */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sora text-lg font-semibold">My Vehicles</h2>
            <Link href="/vehicles/add" className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">+ Add Vehicle</Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {vehicles.slice(0, 3).map(v => (
              <div key={v._id} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                  <img src={v.images?.[0] || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=200'} className="w-full h-full object-cover" alt={v.title} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{v.title}</div>
                  <div className="text-xs text-muted-foreground">{v.brand} {v.model}</div>
                  <div className="text-xs text-green-600 font-medium mt-1">{formatCurrency(v.pricePerDay)}/day</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}