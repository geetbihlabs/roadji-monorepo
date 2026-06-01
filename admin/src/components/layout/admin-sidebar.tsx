'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Car, CalendarCheck, Wallet, Settings, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';

const navItems = [
  { label: 'Overview', href: '/overview', icon: LayoutDashboard },
  { label: 'Users', href: '/users', icon: Users },
  { label: 'Vehicles', href: '/vehicles', icon: Car },
  { label: 'Bookings', href: '/bookings', icon: CalendarCheck },
  { label: 'Earnings', href: '/earnings', icon: Wallet },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function AdminSidebar({ currentRoute }: { currentRoute: string }) {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const handleLogout = () => { logout(); router.push('/login'); };

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-slate-900 flex flex-col z-40">
      <div className="p-6 border-b border-slate-700">
        <Link href="/overview" className="font-sora text-xl font-bold text-white">
          Road<span className="text-green-400">ji</span>
          <span className="block text-xs text-slate-400 font-normal font-dm flex items-center gap-1"><Shield className="w-3 h-3" />Admin Panel</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = currentRoute === href;
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-slate-800 text-green-400 border-l-2 border-green-400 pl-3' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-10 h-10 rounded-auto bg-green-900 text-green-400 flex items-center justify-center font-bold text-sm">A</div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email || 'admin@roadji.com'}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-slate-800 rounded-xl transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );
}