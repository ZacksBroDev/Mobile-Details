import { Star, Quote } from 'lucide-react';

export function ReviewsSection() {
  const reviews = [
    {
      name: 'Michael R.',
      rating: 5,
      text: 'Blake did an amazing job on my truck. The ceramic coating looks incredible and he was super professional. Came right to my house and knocked it out. Highly recommend!',
      service: 'Ceramic Coating'
    },
    {
      name: 'Sarah K.',
      rating: 5,
      text: 'Best detailing I\'ve ever had. The paint correction was worth every penny - my black car finally looks showroom new. Blake is legit and easy to work with.',
      service: 'Paint Correction'
    },
    {
      name: 'David L.',
      rating: 5,
      text: 'Had pet hair everywhere and Blake got it all out. Interior looks and smells brand new. Great communication, showed up on time, fair pricing. Will be using again!',
      service: 'Interior Detail'
    },
    {
      name: 'Jessica M.',
      rating: 5,
      text: 'Super convenient that he comes to you. Got my SUV detailed while I worked from home. Result was perfect and the quote was exactly what he said - no surprises.',
      service: 'Full Detail'
    }
  ];

  return (
    <section id="reviews" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Denver Drivers Are Saying
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-lg font-bold text-foreground">5.0</span>
          </div>
          <p className="text-foreground/60 text-sm">Based on 50+ Google reviews</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="bg-white border-2 border-border rounded-xl p-6 hover:border-primary hover:shadow-xl transition-all relative"
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-foreground/80 mb-4 leading-relaxed">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-border">
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-sm text-foreground/50">{review.service}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-foreground/60 text-sm">
            Reviews shown are representative • See all reviews on{' '}
            <a href="#" className="text-primary hover:underline font-semibold">
              Google
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}