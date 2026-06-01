'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { formatCurrency, formatDate, formatTime } from '@/lib/utils';
import { Calendar, MapPin, Star, Eye } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  ongoing: 'bg-green-100 text-green-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
};

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    api.get('/bookings').then(res => { setBookings(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (!isAuthenticated) return null;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8">
        <h1 className="font-sora text-4xl font-bold mb-2">My Bookings</h1>
        <p className="text-muted-foreground mb-8">Track and manage your vehicle rentals</p>

        {loading ? (
          <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse" />)}</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="font-sora text-xl font-semibold mb-2">No bookings yet</h3>
            <p>Start by browsing our vehicles</p>
            <Link href="/browse" className="inline-block mt-4 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold">Browse Vehicles</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map(booking => (
              <div key={booking._id} className="flex gap-6 p-6 bg-white border rounded-xl hover:shadow-md transition-shadow">
                <div className="w-48 h-32 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  {booking.vehicleId?.images?.[0] ? (
                    <img src={booking.vehicleId.images[0]} alt={booking.vehicleId.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🚗</div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-sora text-lg font-semibold">{booking.vehicleId?.title || 'Vehicle'}</h3>
                      <p className="text-sm text-muted-foreground">{booking.vehicleId?.brand} • {booking.vehicleId?.model}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusColors[booking.status] || 'bg-gray-100'}`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(booking.startDate)} - {formatDate(booking.endDate)}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{booking.pickupLocation}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-sora text-lg font-bold">{formatCurrency(booking.totalPrice)}</div>
                    <Link href={`/vehicle/${booking.vehicleId?._id}`} className="flex items-center gap-1 text-sm text-green-600 font-medium hover:underline">
                      <Eye className="w-4 h-4" /> View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}