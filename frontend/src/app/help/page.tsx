'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HelpCircle, ChevronDown, MessageCircle, Phone, Mail, BookOpen } from 'lucide-react';

const faqs = [
  { q: 'How do I rent a vehicle?', a: "Browse our vehicles, select your dates, fill in your details, and pay securely. You'll get instant confirmation." },
  { q: 'What documents do I need?', a: 'A valid driving license and a government-issued ID (Aadhaar/PAN/Voter ID). For bikes, a two-wheeler license is required.' },
  { q: 'Is insurance included?', a: 'Yes, all bookings include basic insurance coverage. Comprehensive insurance is available at an additional cost.' },
  { q: 'Can I cancel my booking?', a: 'Yes, free cancellation is available up to 24 hours before the pickup time. Cancellations within 24 hours may incur a fee.' },
  { q: 'How do I list my vehicle?', a: 'Sign up as a HOST, go to your dashboard, and click "Add Vehicle". Upload photos, set your price, and start receiving bookings.' },
  { q: 'What payment methods are accepted?', a: 'We accept all major debit/credit cards, UPI, net banking, and wallets through our secure Razorpay payment gateway.' },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20 container mx-auto px-6 py-8 max-w-3xl">
        <div className="text-center mb-12">
          <HelpCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h1 className="font-sora text-4xl font-bold mb-2">Help Center</h1>
          <p className="text-muted-foreground">Find answers to common questions or contact our support team</p>
        </div>

        {/* Quick Links */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: MessageCircle, label: 'Chat with Us', desc: 'Instant support' },
            { icon: Phone, label: 'Call Us', desc: '+91 98765 43210' },
            { icon: Mail, label: 'Email', desc: 'support@roadji.com' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="p-6 bg-gray-50 rounded-xl text-center hover:shadow-md transition-shadow cursor-pointer">
              <Icon className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-semibold">{label}</div>
              <div className="text-sm text-muted-foreground">{desc}</div>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h2 className="font-sora text-2xl font-bold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> Frequently Asked Questions
          </h2>
          {faqs.map((faq, i) => (
            <div key={i} className="border rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left font-medium hover:bg-gray-50 transition-colors">
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-muted-foreground">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}