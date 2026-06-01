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

export default function HostLoginPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true); setError('');
    try { await login(data.email, data.password); router.push('/dashboard'); }
    catch (err: any) { setError(err.response?.data?.message || 'Login failed'); }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center font-sora text-3xl font-bold mb-8">Road<span className="text-green-600">ji</span><span className="block text-sm text-muted-foreground font-dm font-normal">Host Dashboard</span></Link>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-lg p-8 space-y-5">
          {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>}
          <div><label className="block text-sm font-medium mb-2">Email</label><input type="email" {...register('email')} placeholder="host@roadji.com" className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}</div>
          <div><label className="block text-sm font-medium mb-2">Password</label><input type="password" {...register('password')} className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />{errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}</div>
          <button type="submit" disabled={loading} className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50">{loading ? 'Signing in...' : 'Sign In'}</button>
          <p className="text-center text-xs text-muted-foreground">Demo: host@roadji.com / host123</p>
        </form>
      </div>
    </main>
  );
}