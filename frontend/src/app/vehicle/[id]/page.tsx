'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { useBookingStore } from '@/store/booking-store';
import { formatCurrency } from '@/lib/utils';
import { MapPin, Star, Calendar, ShieldCheck, Clock, ChevronLeft, ChevronRight, Share2, CheckCircle } from 'lucide-react';

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { setBookingData } = useBookingStore();
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    api.get(`/vehicles/${params.id}`).then(res => {
      setVehicle(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full" /></div>;
  }

  if (!vehicle) {
    return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-2xl font-bold mb-2">Vehicle not found</h1><Link href="/browse" className="text-green-600 hover:underline">Back to browse</Link></div></div>;
  }

  const images = vehicle.images?.length ? vehicle.images : ['https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800'];

  const handleBook = () => {
    if (!isAuthenticated) { router.push('/login'); return; }
    setBookingData({ vehicleId: vehicle._id, basePrice: vehicle.pricePerDay });
    router.push(`/booking/${vehicle._id}`);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        {/* Image Gallery */}
        <div className="relative h-[50vh] bg-gray-100 overflow-hidden">
          <Image src={images[imgIndex]} alt={vehicle.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/20" />
          {images.length > 1 && (
            <>
              <button onClick={() => setImgIndex(i => (i - 1 + images.length) % images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => setImgIndex(i => (i + 1) % images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white">
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_: any, i: number) => (
                  <button key={i} onClick={() => setImgIndex(i)} className={`w-2 h-2 rounded-full transition-colors ${i === imgIndex ? 'bg-white' : 'bg-white/50'}`} />
                ))}
              </div>
            </>
          )}
          <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white">
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <div className="container mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-sm text-muted-foreground uppercase tracking-wider">{vehicle.brand} {vehicle.model}</span>
                    <h1 className="font-sora text-3xl font-bold mt-1">{vehicle.title}</h1>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{vehicle.location?.area}, {vehicle.location?.city}</span>
                      {vehicle.rating && <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{vehicle.rating.toFixed(1)} ({vehicle.totalBookings} trips)</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Category', value: vehicle.category?.charAt(0).toUpperCase() + vehicle.category?.slice(1) },
                  { label: 'Year', value: vehicle.year },
                  { label: 'Brand', value: vehicle.brand },
                  { label: 'Model', value: vehicle.model },
                ].map(item => (
                  <div key={item.label} className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="font-semibold">{item.value}</div>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div>
                <h2 className="font-sora text-xl font-semibold mb-4">Features</h2>
                <div className="flex flex-wrap gap-2">
                  {(vehicle.features || []).map((f: string) => (
                    <span key={f} className="flex items-center gap-1 px-3 py-2 bg-gray-50 rounded-lg text-sm">
                      <CheckCircle className="w-3 h-3 text-green-600" />{f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Host Info */}
              {vehicle.hostId && (
                <div className="p-6 bg-gray-50 rounded-xl">
                  <h2 className="font-sora text-lg font-semibold mb-4">Listed by</h2>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold text-lg">
                      {vehicle.hostId.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold">{vehicle.hostId.name}</div>
                      <div className="text-sm text-muted-foreground">{vehicle.hostId.email}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Booking Card */}
            <div>
              <div className="sticky top-24 bg-white border rounded-2xl shadow-lg p-6">
                <div className="mb-4">
                  <span className="font-sora text-3xl font-bold text-green-600">{formatCurrency(vehicle.pricePerDay)}</span>
                  <span className="text-muted-foreground">/day</span>
                </div>
                {vehicle.pricePerHour && (
                  <div className="text-sm text-muted-foreground mb-4">{formatCurrency(vehicle.pricePerHour)}/hour also available</div>
                )}

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm"><ShieldCheck className="w-4 h-4 text-green-600" /> Insured vehicle</div>
                  <div className="flex items-center gap-2 text-sm"><Clock className="w-4 h-4 text-green-600" /> Free cancellation 24h before</div>
                  <div className="flex items-center gap-2 text-sm"><Calendar className="w-4 h-4 text-green-600" /> Pickup & drop included</div>
                </div>

                <button onClick={handleBook}
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all">
                  {isAuthenticated ? 'Book Now' : 'Login to Book'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
