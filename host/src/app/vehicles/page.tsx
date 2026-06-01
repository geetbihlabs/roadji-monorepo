'use client';
import { useState, useEffect } from 'react';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { Plus, Edit2, Eye, Star } from 'lucide-react';

const statusColors: Record<string, string> = { active: 'bg-green-100 text-green-700', inactive: 'bg-gray-100 text-gray-500', maintenance: 'bg-amber-100 text-amber-700' };

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/vehicles/host/my').then(r => { setVehicles(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/vehicles" />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="font-sora text-3xl font-bold">My Vehicles</h1><p className="text-muted-foreground">{vehicles.length} vehicles listed</p></div>
          <Link href="/vehicles/add" className="flex items-center gap-2 px-5 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700">
            <Plus className="w-4 h-4" /> Add Vehicle
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{Array.from({length: 6}).map((_, i) => (<div key={i} className="h-48 bg-white rounded-xl animate-pulse" />))}</div>
        ) : vehicles.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center border">
            <div className="text-6xl mb-4">🚗</div><h3 className="font-sora text-xl font-semibold mb-2">No vehicles yet</h3>
            <p className="text-muted-foreground mb-6">List your first vehicle and start earning</p>
            <Link href="/vehicles/add" className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold inline-block hover:bg-green-700">Add Your First Vehicle</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map(v => (
              <div key={v._id} className="bg-white rounded-2xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-gray-100 relative">
                  <img src={v.images?.[0] || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400'} alt={v.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold capitalize ${statusColors[v.status] || 'bg-gray-100 text-gray-500'}`}>{v.status}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-sora font-semibold mb-1 truncate">{v.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{v.brand} • {v.model} • {v.year}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sora text-lg font-bold text-green-600">{formatCurrency(v.pricePerDay)}<span className="text-sm font-normal text-muted-foreground">/day</span></span>
                    {v.rating && <span className="flex items-center gap-1 text-sm"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{v.rating.toFixed(1)}</span>}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/vehicles/${v._id}/edit`} className="flex-1 flex items-center justify-center gap-1 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50"><Edit2 className="w-4 h-4" />Edit</Link>
                    <Link href={`/vehicle/${v._id}`} className="flex-1 flex items-center justify-center gap-1 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50"><Eye className="w-4 h-4" />View</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}