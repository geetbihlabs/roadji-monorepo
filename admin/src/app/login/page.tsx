'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import { z } from 'zod';

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
type LoginForm = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true); setError('');
    try { await login(data.email, data.password); router.push('/overview'); }
    catch (err: any) { setError(err.response?.data?.message || 'Login failed'); }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-sora text-3xl font-bold text-white">Road<span className="text-green-400">ji</span></Link>
          <p className="text-slate-400 mt-2">Admin Panel</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-800 rounded-2xl p-8 space-y-5">
          {error && <div className="p-4 bg-red-900/30 text-red-400 rounded-xl text-sm">{error}</div>}
          <div><label className="block text-sm font-medium mb-2 text-slate-300">Email</label><input type="email" {...register('email')} placeholder="admin@roadji.com" className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500" />{errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}</div>
          <div><label className="block text-sm font-medium mb-2 text-slate-300">Password</label><input type="password" {...register('password')} className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-green-500" />{errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}</div>
          <button type="submit" disabled={loading} className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50">{loading ? 'Signing in...' : 'Sign In'}</button>
          <p className="text-center text-xs text-slate-500">Demo: admin@roadji.com / admin123</p>
        </form>
      </div>
    </main>
  );
}