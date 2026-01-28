import { Droplets, Wrench, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface ServicesSectionProps {
  onQuoteClick: () => void;
}

export function ServicesSection({ onQuoteClick }: ServicesSectionProps) {
  const services = [
    {
      icon: Droplets,
      title: 'Ceramic Coating',
      benefits: [
        'Long-term protection',
        'Enhanced gloss',
        'Hydrophobic finish',
        'Easier maintenance'
      ]
    },
    {
      icon: Wrench,
      title: 'Paint Correction',
      benefits: [
        'Swirl removal',
        'Oxidation treatment',
        'Gloss restoration',
        'Inspection-based'
      ]
    },
    {
      icon: Sparkles,
      title: 'Interior Detail',
      benefits: [
        'Deep clean',
        'Stain removal',
        'Odor elimination',
        'Pet hair removal'
      ]
    }
  ];

  const addons = [
    'Pet Hair Removal',
    'Stain & Odor Treatment',
    'Engine Bay Detail',
    'Headlight Restoration'
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Professional mobile detailing delivered to your location in the Denver metro area
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white border-2 border-border rounded-xl p-6 hover:border-primary hover:shadow-xl transition-all duration-300"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {service.title}
              </h3>

              {/* Benefits */}
              <ul className="space-y-2 mb-6">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-foreground/70">
                    <ArrowRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                onClick={onQuoteClick}
                variant="outline"
                className="w-full border-2 border-foreground/20 hover:border-primary hover:bg-primary hover:text-white group-hover:border-primary transition-all"
              >
                Get Quote
              </Button>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="bg-secondary/50 border-2 border-border rounded-xl p-6 md:p-8">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="text-primary">+</span> Popular Add-Ons
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {addons.map((addon, index) => (
              <div 
                key={index}
                className="bg-white border border-border rounded-lg px-4 py-3 text-center text-sm font-medium text-foreground hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer"
              >
                {addon}
              </div>
            ))}
          </div>
          <p className="text-sm text-foreground/60 mt-4 text-center">
            All pricing is quote-based • Text for fastest response
          </p>
        </div>
      </div>
    </section>
  );
}