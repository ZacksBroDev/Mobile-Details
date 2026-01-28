import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function BeforeAfterSection() {
  const transformations = [
    {
      before: 'https://images.unsplash.com/photo-1755283043781-7a3a7048f0d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBiZWZvcmUlMjBhZnRlciUyMGRldGFpbGluZyUyMHRyYW5zZm9ybWF0aW9ufGVufDF8fHx8MTc2OTU4NjIzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1724156225865-a3c9f88cea24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwYWludCUyMGNvcnJlY3Rpb24lMjBzd2lybCUyMHJlbW92YWx8ZW58MXx8fHwxNzY5NTg2MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Paint Correction',
      description: 'Swirls removed, gloss restored'
    },
    {
      before: 'https://images.unsplash.com/photo-1727940334409-36a3407d623a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBpbnRlcmlvciUyMGRldGFpbGluZyUyMGNsZWFuJTIwbGVhdGhlcnxlbnwxfHx8fDE3Njk1MTM2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1588581952346-a6799a192088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmclMjBjZXJhbWljJTIwY29hdGluZyUyMHdhdGVyJTIwYmVhZHMlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc2OTU4NTQzMHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Ceramic Coating',
      description: 'Long-lasting protection & shine'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Real Results
          </h2>
          <p className="text-lg text-foreground/70">
            See the difference professional detailing makes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {transformations.map((item, index) => (
            <div key={index} className="bg-white border-2 border-border rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-2">
                {/* Before */}
                <div className="relative">
                  <div className="absolute top-3 left-3 bg-foreground/80 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                    BEFORE
                  </div>
                  <ImageWithFallback
                    src={item.before}
                    alt="Before detailing"
                    className="w-full h-48 object-cover grayscale"
                  />
                </div>
                {/* After */}
                <div className="relative">
                  <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                    AFTER
                  </div>
                  <ImageWithFallback
                    src={item.after}
                    alt="After detailing"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
              <div className="p-4 text-center border-t-2 border-border">
                <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-foreground/60">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-foreground/60 mt-8 text-sm">
          Results may vary based on vehicle condition • Photos for illustration purposes
        </p>
      </div>
    </section>
  );
}
