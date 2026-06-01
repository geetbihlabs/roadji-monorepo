'use client';
import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

const statusColors: Record<string, string> = { active: 'bg-green-100 text-green-700', inactive: 'bg-gray-100 text-gray-500', maintenance: 'bg-amber-100 text-amber-700' };

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/vehicles?limit=100').then(r => { setVehicles(r.data.vehicles || r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/vehicles" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-2">Vehicles</h1>
        <p className="text-muted-foreground mb-8">{vehicles.length} vehicles</p>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{Array.from({length: 6}).map((_,i) => <div key={i} className="h-40 bg-white rounded-xl animate-pulse" />)}</div>
        ) : vehicles.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">No vehicles found</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map(v => (
              <div key={v._id} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="h-36 bg-gray-100">
                  <img src={v.images?.[0] || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400'} alt={v.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold capitalize ${statusColors[v.status] || 'bg-gray-100'}`}>{v.status}</span>
                    <span className="text-xs text-muted-foreground">{v.category}</span>
                  </div>
                  <h3 className="font-sora font-semibold mb-1">{v.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{v.brand} &middot; {v.model} &middot; {v.year}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-sora font-bold text-green-600">{formatCurrency(v.pricePerDay)}/day</span>
                    {v.rating && <span className="text-sm">{v.rating}&#9733;</span>}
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