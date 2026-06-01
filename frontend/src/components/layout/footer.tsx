import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-sora text-2xl font-bold mb-4">Road<span className="text-green-500">ji</span></h3>
            <p className="text-slate-400 text-sm leading-relaxed">India's trusted vehicle rental platform. Rent cars, bikes, and scooters in Agartala and beyond.</p>
            <div className="flex gap-4 mt-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-sora font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <Link href="/browse" className="block hover:text-white transition-colors">Browse Vehicles</Link>
              <Link href="/my-bookings" className="block hover:text-white transition-colors">My Bookings</Link>
              <Link href="/wishlist" className="block hover:text-white transition-colors">Wishlist</Link>
              <Link href="/help" className="block hover:text-white transition-colors">Help Center</Link>
            </div>
          </div>
          <div>
            <h4 className="font-sora font-semibold mb-4">For Hosts</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <Link href="/register?role=HOST" className="block hover:text-white transition-colors">List Your Vehicle</Link>
              <Link href="/dashboard" className="block hover:text-white transition-colors">Host Dashboard</Link>
              <Link href="/earnings" className="block hover:text-white transition-colors">Earnings</Link>
            </div>
          </div>
          <div>
            <h4 className="font-sora font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /><span>Battal, Agartala, Tripura</span></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 flex-shrink-0" /><span>+91 98765 43210</span></div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 flex-shrink-0" /><span>support@roadji.com</span></div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Roadji. All rights reserved. Made with ❤️ in Agartala, Tripura.</p>
        </div>
      </div>
    </footer>
  );
}