'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';

const vehicleSchema = z.object({
  title: z.string().min(5), category: z.enum(['car', 'bike', 'scooter', 'auto']),
  brand: z.string().min(1), model: z.string().min(1), year: z.number(),
  registrationNumber: z.string().min(5), pricePerDay: z.number().positive(),
  pricePerHour: z.number().positive().optional(),
  city: z.string().min(1), area: z.string().min(1), address: z.string().min(5),
  features: z.string(),
});

export default function AddVehiclePage() {
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(vehicleSchema),
    defaultValues: { category: 'car', year: 2024 },
  });

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      await api.post('/vehicles', {
        ...data, year: Number(data.year), pricePerDay: Number(data.pricePerDay),
        pricePerHour: data.pricePerHour ? Number(data.pricePerHour) : undefined,
        location: { city: data.city, area: data.area, address: data.address },
        features: data.features.split(',').map((s: string) => s.trim()).filter(Boolean),
        images: ['https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800'],
      });
      setSuccess(true);
      setTimeout(() => router.push('/vehicles'), 2000);
    } catch (err) { console.error(err); alert('Failed to create vehicle'); }
    setSaving(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/vehicles/add" />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="font-sora text-3xl font-bold">Add Vehicle</h1>
          <p className="text-muted-foreground">List a new vehicle for rental</p>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl">Vehicle created successfully! Redirecting...</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border shadow-sm p-8 max-w-2xl space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium mb-2">Title</label>
              <input {...register('title')} placeholder="Maruti Swift Dzire" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>
            <div><label className="block text-sm font-medium mb-2">Category</label>
              <select {...register('category')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="car">Car</option><option value="bike">Bike</option><option value="scooter">Scooter</option><option value="auto">Auto</option>
              </select>
            </div>
            <div><label className="block text-sm font-medium mb-2">Brand</label>
              <input {...register('brand')} placeholder="Maruti" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">Model</label>
              <input {...register('model')} placeholder="Swift Dzire" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">Year</label>
              <input type="number" {...register('year')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">Registration Number</label>
              <input {...register('registrationNumber')} placeholder="BR-01-AB-1234" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">Price Per Day (₹)</label>
              <input type="number" {...register('pricePerDay')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {errors.pricePerDay && <p className="text-red-500 text-xs mt-1">{errors.pricePerDay.message}</p>}
            </div>
            <div><label className="block text-sm font-medium mb-2">Price Per Hour (₹)</label>
              <input type="number" {...register('pricePerHour')} placeholder="Optional" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">City</label>
              <input {...register('city')} placeholder="Agartala" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div><label className="block text-sm font-medium mb-2">Area</label>
              <input {...register('area')} placeholder="Battal" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div className="sm:col-span-2"><label className="block text-sm font-medium mb-2">Full Address</label>
              <input {...register('address')} placeholder="Battal, Agartala, Tripura" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div className="sm:col-span-2"><label className="block text-sm font-medium mb-2">Features (comma-separated)</label>
              <input {...register('features')} placeholder="AC, Music System, Power Steering" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </div>
          <div className="flex gap-4 pt-2">
            <button type="button" onClick={() => router.push('/vehicles')} className="flex-1 py-3 border rounded-xl font-semibold">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : 'Create Vehicle'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}