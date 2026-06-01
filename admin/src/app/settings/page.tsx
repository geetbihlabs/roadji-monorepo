'use client';
import { useState } from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { useAuthStore } from '@/store/auth-store';

export default function AdminSettingsPage() {
  const { user } = useAuthStore();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar currentRoute="/settings" />
      <main className="flex-1 ml-64 p-8">
        <h1 className="font-sora text-3xl font-bold mb-8">Settings</h1>

        <div className="bg-white rounded-2xl border shadow-sm max-w-2xl">
          <div className="p-6 border-b">
            <h2 className="font-sora text-lg font-semibold">Admin Account</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="w-16 h-16 rounded-full bg-green-900 text-green-400 flex items-center justify-center font-bold text-2xl">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div>
                <div className="font-semibold text-lg">{user?.name}</div>
                <div className="text-sm text-muted-foreground">{user?.email}</div>
                <span className="inline-block mt-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">ADMIN</span>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="text-sm text-muted-foreground mb-1">Phone</div>
              <div className="font-medium">{user?.phone || '9876543210'}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}