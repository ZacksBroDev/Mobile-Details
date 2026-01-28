import { useState } from 'react';
import { Header } from '@/app/components/header';
import { MobileCTABar } from '@/app/components/mobile-cta-bar';
import { HeroSection } from '@/app/components/hero-section';
import { ServicesSection } from '@/app/components/services-section';
import { BeforeAfterSection } from '@/app/components/before-after-section';
import { HowItWorksSection } from '@/app/components/how-it-works-section';
import { ReviewsSection } from '@/app/components/reviews-section';
import { ServiceAreaSection } from '@/app/components/service-area-section';
import { FAQSection } from '@/app/components/faq-section';
import { Footer } from '@/app/components/footer';
import { BookingModal } from '@/app/components/booking-modal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header onBookClick={() => setBookingModalOpen(true)} />

      {/* Main Content */}
      <main className="pt-16">
        <HeroSection onBookClick={() => setBookingModalOpen(true)} />
        <ServicesSection onQuoteClick={() => setBookingModalOpen(true)} />
        <BeforeAfterSection />
        <HowItWorksSection />
        <ReviewsSection />
        <ServiceAreaSection />
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer onBookClick={() => setBookingModalOpen(true)} />

      {/* Mobile Bottom CTA Bar */}
      <MobileCTABar onBookClick={() => setBookingModalOpen(true)} />

      {/* Booking Modal */}
      <BookingModal 
        open={bookingModalOpen} 
        onClose={() => setBookingModalOpen(false)} 
      />
    </div>
  );
}