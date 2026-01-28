import { MessageCircle, Camera, CalendarCheck } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: MessageCircle,
      number: '1',
      title: 'Text or Call',
      description: 'Reach out via text (fastest) or call for a quick chat about your vehicle'
    },
    {
      icon: Camera,
      number: '2',
      title: 'Share Photos',
      description: 'Send a few photos of your car so we can give you an accurate quote'
    },
    {
      icon: CalendarCheck,
      number: '3',
      title: 'Schedule & Relax',
      description: 'Pick a time that works for you — we\'ll come to your location and handle the rest'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-foreground/70">
            Getting your car detailed is simple and convenient
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10" 
               style={{ width: 'calc(100% - 12rem)', left: '6rem' }} />

          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative bg-white border-2 border-border rounded-xl p-6 hover:border-primary hover:shadow-xl transition-all"
            >
              {/* Number Badge */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">{step.number}</span>
              </div>

              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-4">
                <step.icon className="h-8 w-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}