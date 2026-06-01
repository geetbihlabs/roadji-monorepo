'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HostSidebar } from '@/components/layout/host-sidebar';
import { useAuthStore } from '@/store/auth-store';
import { api } from '@/lib/api';
import { z } from 'zod';

const profileSchema = z.object({ name: z.string().min(2), phone: z.string().length(10) });

export default function SettingsPage() {
  const { user } = useAuthStore();
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', phone: user?.phone || '' },
  });

  const onSubmit = async (data: any) => {
    setSaving(true);
    try { await api.patch('/auth/profile', data); window.location.reload(); } catch (e) { console.error(e); }
    setSaving(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <HostSidebar currentRoute="/settings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-8">Settings</h1>

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden max-w-2xl">
          <div className="p-6 border-b">
            <h2 className="font-sora text-lg font-semibold">Profile Information</h2>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-2xl">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-lg">{user?.name}</div>
                <div className="text-sm text-muted-foreground">{user?.email}</div>
              </div>
            </div>
            <div><label className="block text-sm font-medium mb-2">Full Name</label>
              <input {...register('name')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div><label className="block text-sm font-medium mb-2">Phone</label>
              <input {...register('phone')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
            <button type="submit" disabled={saving}
              className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}