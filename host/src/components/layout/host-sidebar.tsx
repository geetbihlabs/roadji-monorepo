'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Car, CalendarCheck, Wallet, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Vehicles', href: '/vehicles', icon: Car },
  { label: 'Bookings', href: '/bookings', icon: CalendarCheck },
  { label: 'Earnings', href: '/earnings', icon: Wallet },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function HostSidebar({ currentRoute }: { currentRoute: string }) {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const handleLogout = () => { logout(); router.push('/login'); };

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-zinc-200 flex flex-col z-40">
      <div className="p-6 border-b border-zinc-200">
        <Link href="/dashboard" className="font-sora text-xl font-bold">
          Road<span className="text-green-600">ji</span>
          <span className="block text-xs text-muted-foreground font-normal font-dm">Host Dashboard</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = currentRoute === href || currentRoute.startsWith(href + '/');
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-green-50 text-green-700 border-l-2 border-green-600 pl-3' : 'text-zinc-600 hover:bg-zinc-100'}`}>
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-200">
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-10 h-10 rounded-auto bg-green-100 text-green-700 flex items-center justify-center font-bold text-sm">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{user?.name}</div>
            <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );
}
