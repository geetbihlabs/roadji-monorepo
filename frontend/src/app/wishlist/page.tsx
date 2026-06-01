'use client';

import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { VehicleCard } from '@/components/vehicle/vehicle-card';
import { useWishlistStore } from '@/store/wishlist-store';
import { Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import Link from 'next/link';

interface Vehicle {
  _id: string; title: string; category: string; brand: string; model: string;
  images: string[]; pricePerDay: number; location: { city: string; area: string };
  rating?: number; totalBookings: number;
}

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (items.length === 0) { setLoading(false); return; }
    Promise.all(items.map(id => api.get(`/vehicles/${id}`).then(r => r.data).catch(() => null)))
      .then(results => setVehicles(results.filter(Boolean)));
    setLoading(false);
  }, [items]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-2">
          <Heart className="w-8 h-8 text-rose-500" />
          <h1 className="font-sora text-4xl font-bold">Wishlist</h1>
        </div>
        <p className="text-muted-foreground mb-8">{vehicles.length} vehicles saved</p>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 bg-gray-100 rounded-xl animate-pulse" />)}</div>
        ) : vehicles.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Heart className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <h3 className="font-sora text-xl font-semibold mb-2">Your wishlist is empty</h3>
            <p>Save vehicles you like by clicking the heart icon</p>
            <Link href="/browse" className="inline-block mt-4 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold">Browse Vehicles</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicles.map(v => <VehicleCard key={v._id} vehicle={v} />)}
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}