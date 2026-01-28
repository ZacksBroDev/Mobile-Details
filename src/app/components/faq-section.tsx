import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How does pricing work?',
      answer: 'All our services are quote-based because every vehicle is different. Text us photos of your car and we\'ll give you an accurate quote. This ensures you only pay for what your vehicle actually needs — no hidden fees, no surprises.'
    },
    {
      question: 'Do you really come to my location?',
      answer: 'Yes! That\'s the whole point. We bring all our equipment and supplies to you — whether you\'re at home, work, or anywhere in the Denver metro area. You just need access to water and electricity.'
    },
    {
      question: 'How long does a detail take?',
      answer: 'It depends on the service and condition of your vehicle. A basic interior detail might take 2-3 hours, while paint correction and ceramic coating can take a full day. We\'ll give you an estimated time when we provide your quote.'
    },
    {
      question: 'What areas do you service?',
      answer: 'We serve Denver and the surrounding metro area including Aurora, Lakewood, Arvada, Westminster, Thornton, Centennial, and Highlands Ranch. Not sure if we cover your area? Just text us!'
    },
    {
      question: 'What\'s the fastest way to get a quote?',
      answer: 'Text us at (720) 487-6659! Send a few photos of your vehicle (exterior and interior) along with what service you\'re interested in. We typically respond within a few hours during business hours.'
    },
    {
      question: 'Is ceramic coating worth it?',
      answer: 'Absolutely, especially in Colorado. Ceramic coating provides long-lasting protection against UV rays, road salt, dirt, and makes your car much easier to wash. It\'s an investment that protects your vehicle\'s paint for years.'
    },
    {
      question: 'Can you remove pet hair?',
      answer: 'Yes! Pet hair removal is one of our specialties. We have professional tools and techniques to thoroughly remove pet hair from upholstery, carpets, and hard-to-reach areas. Just mention it when you request your quote.'
    },
    {
      question: 'Do I need to be present during the service?',
      answer: 'Not necessarily. As long as we have access to your vehicle, water, and electricity, you can go about your day. Many customers leave for work or errands while we detail their car.'
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/70">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white border-2 border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-secondary/30 transition-colors"
              >
                <span className="font-bold text-foreground text-lg pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`h-5 w-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <p className="text-foreground/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-foreground/70 mb-4">
            Still have questions?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="sms:7204876659" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
              Text Us
            </a>
            <a href="tel:7204876659" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-border text-foreground rounded-lg hover:border-primary hover:bg-secondary transition-colors font-semibold">
              Call (720) 487-6659
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
