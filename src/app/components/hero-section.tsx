import { Check, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section className="relative bg-white pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Subtle automotive motif background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <svg viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 200 Q200 150 300 200 T500 200 T700 200" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" opacity="0.5"/>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Mobile Detailing in Denver
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-primary mb-6">
              We Come To You.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Ceramic Coatings • Paint Correction • Interior Details
            </p>

            {/* Trust Chips */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full border border-border">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Mobile Service</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full border border-border">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Insured</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full border border-border">
                <Check className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">50+ 5-Star Reviews</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a href="sms:7204876659" className="flex-1 sm:flex-initial">
                <Button 
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg shadow-lg"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Text for Quote
                </Button>
              </a>
              <a href="tel:7204876659" className="flex-1 sm:flex-initial">
                <Button 
                  size="lg"
                  variant="outline"
                  className="w-full border-2 border-foreground/20 hover:border-foreground hover:bg-secondary px-8 py-6 text-lg"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </Button>
              </a>
            </div>

            <button 
              onClick={onBookClick}
              className="text-foreground/70 hover:text-foreground underline underline-offset-4 transition-colors"
            >
              Or request a quote + book online →
            </button>

            <p className="text-sm text-foreground/50 mt-6">
              Custom quotes based on vehicle condition • Text (720) 487-6659 for fastest response
            </p>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763208384613-8b46cf585cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMGNhciUyMGRldGFpbGluZyUyMG1vYmlsZSUyMHNlcnZpY2UlMjB2YW58ZW58MXx8fHwxNzY5NTg2MTkyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mobile Detailing Service"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            {/* Accent element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>

      {/* Road line divider */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}