'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { VehicleCard } from '@/components/vehicle/vehicle-card';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Car, ShieldCheck, Clock, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Vehicle {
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
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = React.useState<Vehicle[]>([]);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    api.get('/vehicles/featured?limit=4').then(res => {
      setVehicles(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));

    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-badge', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' });
      gsap.from('.hero-title', { y: 80, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
      gsap.from('.hero-subtitle', { y: 60, opacity: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' });
      gsap.from('.hero-cta', { y: 40, opacity: 0, duration: 0.6, delay: 0.8, ease: 'power3.out' });
      gsap.from('.hero-stats', { y: 30, opacity: 0, duration: 0.6, delay: 1, stagger: 0.15, ease: 'power3.out' });

      gsap.utils.toArray('.fade-up').forEach((el: any) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 85%' },
          y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div ref={heroRef}>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-amber-50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(22,163,74,0.08),transparent_50%)]" />
          <div className="container mx-auto px-6 py-32 relative z-10">
            <div className="max-w-3xl">
              <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                Tripura's #1 Vehicle Rental Platform
              </div>
              <h1 className="hero-title font-sora text-6xl md:text-7xl font-bold leading-tight mb-6">
                Rent Any Vehicle,{' '}
                <span className="text-green-600">Anywhere</span>
              </h1>
              <p className="hero-subtitle text-xl text-muted-foreground mb-8 max-w-xl">
                From Maruti Swift to Activa — rent cars, bikes, and scooters in Agartala with trusted hosts and instant booking.
              </p>
              <div className="hero-cta flex flex-wrap gap-4">
                <Link href="/browse" className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-all shadow-lg shadow-green-200">
                  <Car className="w-5 h-5" />
                  Browse Vehicles
                </Link>
                <Link href="/register?role=HOST" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-foreground rounded-xl font-semibold border hover:bg-gray-50 transition-all">
                  List Your Vehicle
                </Link>
              </div>
              <div className="hero-stats flex gap-8 mt-12">
                {[
                  { value: '500+', label: 'Vehicles' },
                  { value: '200+', label: 'Hosts' },
                  { value: '2K+', label: 'Happy Customers' },
                  { value: '4.8★', label: 'Average Rating' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-sora text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 fade-up">
              <h2 className="font-sora text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground text-lg">Renting a vehicle has never been easier</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 fade-up">
              {[
                { icon: '🔍', step: '01', title: 'Browse & Select', desc: 'Search from 500+ vehicles across Agartala. Filter by type, price, or location.' },
                { icon: '📅', step: '02', title: 'Book Instantly', desc: 'Pick your dates, fill in details, and pay securely. Confirmation in seconds.' },
                { icon: '🚗', step: '03', title: 'Pick Up & Go', desc: 'Meet your host, verify documents, and hit the road. It\'s that simple.' },
              ].map((item) => (
                <div key={item.step} className="text-center p-8 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="font-sora text-5xl font-bold text-green-100 mb-2">{item.step}</div>
                  <h3 className="font-sora text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Vehicles */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between mb-8 fade-up">
              <div>
                <h2 className="font-sora text-4xl font-bold mb-2">Featured Vehicles</h2>
                <p className="text-muted-foreground">Most booked vehicles in Agartala</p>
              </div>
              <Link href="/browse" className="text-green-600 font-semibold hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 fade-up">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-xl h-80 animate-pulse" />
                ))
              ) : vehicles.length > 0 ? (
                vehicles.map((v) => <VehicleCard key={v._id} vehicle={v} variant="grid" />)
              ) : (
                <div className="col-span-4 text-center py-12 text-muted-foreground">
                  No vehicles available yet. <Link href="/browse" className="text-green-600">Browse all</Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-20 bg-green-600 text-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {[
                { icon: ShieldCheck, title: 'Verified Hosts', desc: 'All hosts verified with documents' },
                { icon: Clock, title: '24/7 Support', desc: 'Always here to help you' },
                { icon: Car, title: 'Insured Vehicles', desc: 'All bookings include insurance' },
                { icon: Star, title: 'Best Prices', desc: 'Guaranteed lowest rates' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="fade-up">
                  <Icon className="w-10 h-10 mx-auto mb-3 opacity-80" />
                  <h3 className="font-sora text-lg font-semibold mb-1">{title}</h3>
                  <p className="text-green-100 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
