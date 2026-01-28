import { MapPin, Check } from 'lucide-react';

export function ServiceAreaSection() {
  const cities = [
    'Denver',
    'Aurora',
    'Lakewood',
    'Arvada',
    'Westminster',
    'Thornton',
    'Centennial',
    'Highlands Ranch'
  ];

  return (
    <section id="service-area" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Serving Denver + Surrounding Metro
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            Professional mobile detailing delivered to your home, office, or anywhere you need
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {cities.map((city, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 bg-white border-2 border-border rounded-lg px-4 py-3 hover:border-primary hover:shadow-lg transition-all"
              >
                <Check className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium text-sm">{city}</span>
              </div>
            ))}
          </div>

          <p className="text-foreground/60 mt-8 text-sm">
            Don't see your city? <a href="sms:7204876659" className="text-primary hover:underline font-semibold">Text us</a> to check if we service your area
          </p>
        </div>
      </div>
    </section>
  );
}