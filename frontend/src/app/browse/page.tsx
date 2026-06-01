'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { VehicleCard } from '@/components/vehicle/vehicle-card';
import { api } from '@/lib/api';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface Vehicle {
  _id: string; title: string; category: string; brand: string; model: string;
  images: string[]; pricePerDay: number; location: { city: string; area: string };
  rating?: number; totalBookings: number;
}

const categories = ['all', 'car', 'bike', 'scooter', 'auto'];

export default function BrowsePage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category !== 'all') params.set('category', category);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);

    api.get(`/vehicles?${params.toString()}`).then(res => {
      setVehicles(res.data.vehicles || res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [search, category, minPrice, maxPrice]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-sora text-4xl font-bold mb-2">Browse Vehicles</h1>
            <p className="text-muted-foreground">{vehicles.length} vehicles available in Agartala</p>
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className="md:hidden flex items-center gap-2 px-4 py-2 border rounded-lg">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden'} md:block`}>
            <div className="sticky top-24 space-y-6 bg-gray-50 p-6 rounded-xl">
              <h3 className="font-sora font-semibold">Category</h3>
              <div className="space-y-2">
                {categories.map(c => (
                  <button key={c} onClick={() => setCategory(c)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${category === c ? 'bg-green-100 text-green-700' : 'hover:bg-gray-200'}`}>
                    {c === 'all' ? 'All Vehicles' : c.charAt(0).toUpperCase() + c.slice(1)}
                  </button>
                ))}
              </div>

              <div className="border-t pt-4">
                <h3 className="font-sora font-semibold mb-3">Price Range</h3>
                <div className="space-y-2">
                  <input type="number" placeholder="Min price" value={minPrice} onChange={e => setMinPrice(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg text-sm" />
                  <input type="number" placeholder="Max price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg text-sm" />
                </div>
              </div>

              {(category !== 'all' || minPrice || maxPrice) && (
                <button onClick={() => { setCategory('all'); setMinPrice(''); setMaxPrice(''); }}
                  className="text-sm text-red-600 hover:underline">Clear filters</button>
              )}
            </div>
          </aside>

          {/* Vehicle Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input type="text" placeholder="Search vehicles, brands, or locations..."
                  value={search} onChange={e => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-xl h-72 animate-pulse" />
                ))}
              </div>
            ) : vehicles.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map(v => <VehicleCard key={v._id} vehicle={v} />)}
              </div>
            ) : (
              <div className="text-center py-16 text-muted-foreground">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-sora text-xl font-semibold mb-2">No vehicles found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
