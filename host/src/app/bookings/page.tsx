'use client';
import { useState, useEffect } from 'react';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

const statusColors: Record<string, string> = { pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-blue-100 text-blue-700', ongoing: 'bg-green-100 text-green-700', completed: 'bg-gray-100 text-gray-600', cancelled: 'bg-red-100 text-red-700' };
const statusIcons: Record<string, any> = { pending: Clock, confirmed: CheckCircle, ongoing: Clock, completed: CheckCircle, cancelled: XCircle };

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/bookings/host').then(r => { setBookings(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try { const r = await api.patch(`/bookings/${id}/status`, { status }); setBookings(prev => prev.map(b => b._id === id ? r.data : b)); } catch (e) { console.error(e); }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
  const statuses = ['all', 'pending', 'confirmed', 'ongoing', 'completed', 'cancelled'];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/bookings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-2">Bookings</h1>
        <p className="text-muted-foreground mb-6">{bookings.length} total bookings</p>

        <div className="flex gap-2 mb-6 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium ${filter === s ? 'bg-green-600 text-white' : 'bg-white border text-zinc-600 hover:bg-gray-50'}`}>
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
              <span className="ml-1 text-xs opacity-70">({s === 'all' ? bookings.length : bookings.filter(b => b.status === s).length})</span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map(b => {
            const Icon = statusIcons[b.status] || Clock;
            return (
              <div key={b._id} className="bg-white rounded-2xl border shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{b.vehicleId?.title}</h3>
                    <p className="text-sm text-muted-foreground">{b.customerId?.name} • {b.customerId?.phone}</p>
                  </div>
                  <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium capitalize ${statusColors[b.status] || 'bg-gray-100'}`}>
                    <Icon className="w-4 h-4" />{b.status}
                  </span>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 text-sm mb-4">
                  <div><span className="text-muted-foreground">Dates:</span> {formatDate(b.startDate)} - {formatDate(b.endDate)}</div>
                  <div><span className="text-muted-foreground">Time:</span> {b.startTime} - {b.endTime}</div>
                  <div><span className="text-muted-foreground">Location:</span> {b.pickupLocation}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="font-sora text-xl font-bold">{formatCurrency(b.totalPrice)}</div>
                  {b.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => updateStatus(b._id, 'confirmed')} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">Confirm</button>
                      <button onClick={() => updateStatus(b._id, 'cancelled')} className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-50">Decline</button>
                    </div>
                  )}
                  {b.status === 'ongoing' && (
                    <button onClick={() => updateStatus(b._id, 'completed')} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700">Mark Complete</button>
                  )}
                </div>
              </div>
            );
          })}
          {!loading && filtered.length === 0 && <div className="text-center py-16 text-muted-foreground">No bookings found</div>}
        </div>
      </main>
    </div>
  );
}