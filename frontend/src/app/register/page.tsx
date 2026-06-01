'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth-store';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().length(10, 'Phone must be 10 digits').regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['CUSTOMER', 'HOST']),
}).refine(data => data.password === data.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register: registerUser } = useAuthStore();
  const router = useSearchParams();
  const roleParam = router.get('role') as 'CUSTOMER' | 'HOST' | null;
  const [selectedRole, setSelectedRole] = useState<'CUSTOMER' | 'HOST'>(roleParam || 'CUSTOMER');

  const { register: formRegister, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    defaultValues: { role: selectedRole },
  });

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    setError('');
    try {
      await registerUser(data);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-sora text-3xl font-bold">Road<span className="text-green-600">ji</span></Link>
          <h1 className="font-sora text-2xl font-bold mt-6">Create your account</h1>
          <p className="text-muted-foreground mt-2">Join Roadji today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-lg p-8 space-y-5">
          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-3">
            {(['CUSTOMER', 'HOST'] as const).map(role => (
              <button key={role} type="button" onClick={() => { setSelectedRole(role); formRegister('role').onChange({ target: { value: role } }); }}
                className={`p-4 rounded-xl border-2 text-center transition-all ${selectedRole === role ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="text-2xl mb-1">{role === 'CUSTOMER' ? '🚗' : '🏠'}</div>
                <div className="font-semibold text-sm">{role === 'CUSTOMER' ? 'Rent a Vehicle' : 'List My Vehicle'}</div>
              </button>
            ))}
          </div>

          {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm">{error}</div>}

          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input {...formRegister('name')} placeholder="Priya Sharma"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" {...formRegister('email')} placeholder="you@example.com"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone (10-digit)</label>
            <input type="tel" {...formRegister('phone')} placeholder="9876543210"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input type="password" {...formRegister('password')} placeholder="••••••••"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <input type="password" {...formRegister('confirmPassword')} placeholder="••••••••"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <Link href="/login" className="text-green-600 font-semibold hover:underline">Sign In</Link>
          </p>
        </form>
      </div>
    </main>
  );
}