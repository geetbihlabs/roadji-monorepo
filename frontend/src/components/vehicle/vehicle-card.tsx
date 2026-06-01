'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, MapPin, Star } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist-store';
import { formatCurrency } from '@/lib/utils';

interface VehicleCardProps {
  vehicle: {
    _id: string;
    title: string;
    category: string;
    brand: string;
    model: string;
    images: string[];
    pricePerDay: number;
    location: { city: string; area: string };
    rating?: number;
    totalBookings: number;
    status?: string;
  };
  variant?: 'grid' | 'list';
}

const categoryColors: Record<string, string> = {
  car: 'bg-blue-100 text-blue-700',
  bike: 'bg-green-100 text-green-700',
  scooter: 'bg-amber-100 text-amber-700',
  auto: 'bg-purple-100 text-purple-700',
};

const statusColors: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  maintenance: 'bg-amber-100 text-amber-700',
  inactive: 'bg-gray-100 text-gray-500',
};

export function VehicleCard({ vehicle, variant = 'grid' }: VehicleCardProps) {
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(vehicle._id);

  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
      <Link href={`/vehicle/${vehicle._id}`} className="block">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border hover:shadow-xl transition-all duration-200 group">
          <div className="relative aspect-video">
            <Image
              src={vehicle.images[0] || 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800'}
              alt={vehicle.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 rounded-lg text-xs font-semibold capitalize ${categoryColors[vehicle.category] || 'bg-gray-100 text-gray-700'}`}>
                {vehicle.category}
              </span>
            </div>
            <button
              onClick={(e) => { e.preventDefault(); toggle(vehicle._id); }}
              className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur hover:bg-white transition-all"
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : 'text-gray-600'}`} />
            </button>
            {vehicle.status && vehicle.status !== 'active' && (
              <div className="absolute bottom-3 left-3">
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${statusColors[vehicle.status]}`}>
                  {vehicle.status}
                </span>
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-sora font-semibold text-lg mb-1 line-clamp-1">{vehicle.title}</h3>
            <p className="text-muted-foreground text-sm mb-2">{vehicle.brand} • {vehicle.model}</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
              <MapPin className="w-3 h-3" />
              <span>{vehicle.location.area}, {vehicle.location.city}</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-sora text-xl font-bold text-green-600">{formatCurrency(vehicle.pricePerDay)}</span>
                <span className="text-sm text-muted-foreground">/day</span>
              </div>
              {vehicle.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">{vehicle.rating.toFixed(1)}</span>
                  <span className="text-xs text-muted-foreground">({vehicle.totalBookings})</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}