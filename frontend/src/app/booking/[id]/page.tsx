'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { api } from '@/lib/api';
import { useBookingStore } from '@/store/booking-store';
import { useAuthStore } from '@/store/auth-store';
import { formatCurrency, formatDate } from '@/lib/utils';
import { z } from 'zod';
import { Check, ChevronRight, Calendar, User, CreditCard, Loader2 } from 'lucide-react';

const dateSchema = z.object({
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  startTime: z.string(),
  endTime: z.string(),
  pickupLocation: z.string().min(5, 'Pickup location is required'),
});

const customerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().length(10, 'Valid phone required'),
  terms: z.boolean().refine(v => v === true, 'You must accept terms'),
});

const steps = ['Date & Time', 'Your Info', 'Payment'];

export default function BookingPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { setBookingData, ...bookingState } = useBookingStore();
  const [step, setStep] = useState(0);
  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const dateForm = useForm({
    resolver: zodResolver(dateSchema),
    defaultValues: { startTime: '10:00', endTime: '10:00', pickupLocation: '' },
  });

  const customerForm = useForm({
    resolver: zodResolver(customerSchema),
  });

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    api.get(`/vehicles/${params.id}`).then(res => {
      setVehicle(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>;
  if (!vehicle) return null;

  const handleDateSubmit = dateForm.handleSubmit(data => {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000));
    const basePrice = vehicle.pricePerDay * days;
    const platformFee = Math.round(basePrice * 0.10);
    setBookingData({ vehicleId: vehicle._id, startDate: data.startDate, endDate: data.endDate, startTime: data.startTime, endTime: data.endTime, pickupLocation: data.pickupLocation, basePrice, platformFee, totalPrice: basePrice + platformFee });
    setStep(1);
  });

  const handleCustomerSubmit = customerForm.handleSubmit(() => setStep(2));

  const handlePayment = async () => {
    setSubmitting(true);
    try {
      const bookingRes = await api.post('/bookings', {
        vehicleId: vehicle._id,
        startDate: bookingState.startDate,
        endDate: bookingState.endDate,
        startTime: bookingState.startTime,
        endTime: bookingState.endTime,
        pickupLocation: bookingState.pickupLocation,
      });
      // Simulate Razorpay — in production, open Razorpay modal here
      await api.post(`/bookings/${bookingRes.data._id}/confirm-payment`, {
        razorpayOrderId: 'order_' + Date.now(),
        razorpayPaymentId: 'pay_' + Date.now(),
      });
      router.push('/my-bookings?success=true');
    } catch (err) {
      console.error(err);
      alert('Payment failed. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8 max-w-2xl">
        <h1 className="font-sora text-3xl font-bold mb-2">Book {vehicle.title}</h1>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8 mt-4">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${i <= step ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-sm font-medium hidden sm:block ${i <= step ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-green-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* Step 0: Date & Time */}
        {step === 0 && (
          <form onSubmit={handleDateSubmit} className="space-y-5 bg-gray-50 p-6 rounded-2xl">
            <h2 className="font-sora text-xl font-semibold flex items-center gap-2"><Calendar className="w-5 h-5" /> Select Dates</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <input type="date" {...dateForm.register('startDate')} min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
                {dateForm.formState.errors.startDate && <p className="text-red-500 text-xs mt-1">{dateForm.formState.errors.startDate.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <input type="date" {...dateForm.register('endDate')}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
                {dateForm.formState.errors.endDate && <p className="text-red-500 text-xs mt-1">{dateForm.formState.errors.endDate.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Pickup Time</label>
                <input type="time" {...dateForm.register('startTime')}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Return Time</label>
                <input type="time" {...dateForm.register('endTime')}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Pickup Location</label>
              <input type="text" {...dateForm.register('pickupLocation')} placeholder="Battal, Agartala"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {dateForm.formState.errors.pickupLocation && <p className="text-red-500 text-xs mt-1">{dateForm.formState.errors.pickupLocation.message}</p>}
            </div>
            <button type="submit" className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Step 1: Customer Info */}
        {step === 1 && (
          <form onSubmit={handleCustomerSubmit} className="space-y-5 bg-gray-50 p-6 rounded-2xl">
            <h2 className="font-sora text-xl font-semibold flex items-center gap-2"><User className="w-5 h-5" /> Your Information</h2>
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input {...customerForm.register('name')} placeholder="Your full name"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {customerForm.formState.errors.name && <p className="text-red-500 text-xs mt-1">{customerForm.formState.errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <input type="tel" {...customerForm.register('phone')} placeholder="9876543210"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" />
              {customerForm.formState.errors.phone && <p className="text-red-500 text-xs mt-1">{customerForm.formState.errors.phone.message}</p>}
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" {...customerForm.register('terms')} className="mt-1" />
              <span className="text-sm">I agree to the <span className="text-green-600">Terms & Conditions</span> and <span className="text-green-600">Cancellation Policy</span></span>
            </div>
            {customerForm.formState.errors.terms && <p className="text-red-500 text-xs">{customerForm.formState.errors.terms.message}</p>}
            <div className="flex gap-3">
              <button type="button" onClick={() => setStep(0)} className="flex-1 py-3 border rounded-xl font-semibold">Back</button>
              <button type="submit" className="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2">Next <ChevronRight className="w-4 h-4" /></button>
            </div>
          </form>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="space-y-5">
            {/* Booking Summary */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h2 className="font-sora text-xl font-semibold mb-4">Booking Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span>Vehicle</span><span className="font-medium">{vehicle.title}</span></div>
                <div className="flex justify-between"><span>Dates</span><span className="font-medium">{formatDate(bookingState.startDate!)} - {formatDate(bookingState.endDate!)}</span></div>
                <div className="flex justify-between"><span>Days</span><span className="font-medium">{bookingState.totalDays}</span></div>
                <div className="flex justify-between"><span>Pickup</span><span className="font-medium">{bookingState.pickupLocation}</span></div>
                <div className="border-t pt-3 flex justify-between"><span>Base Price ({bookingState.totalDays} days)</span><span>{formatCurrency(bookingState.basePrice)}</span></div>
                <div className="flex justify-between text-green-600"><span>Platform Fee (10%)</span><span>+ {formatCurrency(bookingState.platformFee)}</span></div>
                <div className="border-t pt-3 flex justify-between font-bold text-lg"><span>Total</span><span className="text-green-600">{formatCurrency(bookingState.totalPrice)}</span></div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h2 className="font-sora text-xl font-semibold mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment</h2>
              <div className="p-4 border-2 border-green-200 rounded-xl bg-green-50">
                <div className="flex items-center gap-2 mb-2"><div className="w-8 h-5 bg-blue-600 rounded text-white text-xs font-bold flex items-center justify-center">VISA</div><div className="w-8 h-5 bg-red-500 rounded text-white text-xs font-bold flex items-center justify-center">MC</div><span className="text-sm text-muted-foreground">Razorpay Secure Payment</span></div>
                <p className="text-sm text-muted-foreground">Your payment is processed securely by Razorpay. We never store your card details.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 py-3 border rounded-xl font-semibold">Back</button>
              <button onClick={handlePayment} disabled={submitting}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
                {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</> : <>Pay {formatCurrency(bookingState.totalPrice)}</>}
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}