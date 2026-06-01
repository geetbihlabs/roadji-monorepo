'use client';
import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { api } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusColors: Record<string, string> = { pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-blue-100 text-blue-700', ongoing: 'bg-green-100 text-green-700', completed: 'bg-gray-100 text-gray-600', cancelled: 'bg-red-100 text-red-700' };

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookings/all').then(r => { setBookings(r.data.bookings || r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/bookings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-2">Bookings</h1>
        <p className="text-muted-foreground mb-8">{bookings.length} total bookings</p>

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr><th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Vehicle</th><th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Customer</th><th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Amount</th><th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Status</th><th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Date</th></tr>
            </thead>
            <tbody className="divide-y">
              {bookings.map(b => (
                <tr key={b._id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium">{b.vehicleId?.title || 'Deleted Vehicle'}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{b.customerId?.name || 'Unknown'}</td>
                  <td className="px-6 py-4 font-sora font-semibold">{formatCurrency(b.totalPrice)}</td>
                  <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[b.status] || 'bg-gray-100'}`}>{b.status}</span></td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{formatDate(b.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && bookings.length === 0 && <div className="text-center py-16 text-muted-foreground">No bookings found</div>}
        </div>
      </main>
    </div>
  );
}