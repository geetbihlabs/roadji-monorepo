'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useAuthStore } from '@/store/auth-store';
import { api } from '@/lib/api';
import { User, Mail, Phone, Shield } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name || '', phone: user?.phone || '' },
  });

  if (!isAuthenticated) return null;

  const onSubmit = async (data: any) => {
    setSaving(true);
    try {
      const res = await api.patch('/auth/profile', data);
      const updatedUser = res.data;
      localStorage.setItem('roadji_user', JSON.stringify(updatedUser));
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
    setSaving(false);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8 max-w-2xl">
        <h1 className="font-sora text-4xl font-bold mb-8">My Profile</h1>

        <div className="bg-white border rounded-2xl overflow-hidden">
          {/* Avatar */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-8 flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl font-bold">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="text-white">
              <h2 className="font-sora text-2xl font-bold">{user?.name}</h2>
              <p className="text-green-100">{user?.role}</p>
            </div>
          </div>

          {/* Info */}
          <div className="p-8 space-y-6">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <User className="w-5 h-5 text-muted-foreground" />
              <div><div className="text-sm text-muted-foreground">Name</div><div className="font-medium">{user?.name}</div></div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div><div className="text-sm text-muted-foreground">Email</div><div className="font-medium">{user?.email}</div></div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div><div className="text-sm text-muted-foreground">Phone</div><div className="font-medium">{user?.phone}</div></div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <div>
                <div className="text-sm text-muted-foreground">Account Type</div>
                <div className="font-medium">{user?.role}</div>
              </div>
            </div>

            <button onClick={() => setEditing(!editing)}
              className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700">
              {editing ? 'Cancel Editing' : 'Edit Profile'}
            </button>

            {editing && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 border-t pt-6">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input {...register('name')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input {...register('phone')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                </div>
                <button type="submit" disabled={saving}
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}