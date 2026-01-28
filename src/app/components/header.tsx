import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img 
            src="figma:asset/a94c8a503c789b40706180782a492242c0a42759.png" 
            alt="Mobile Details Logo" 
            className="h-10 w-auto"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => scrollToSection('services')}
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Services
          </button>
          <button 
            onClick={() => scrollToSection('reviews')}
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Reviews
          </button>
          <button 
            onClick={() => scrollToSection('service-area')}
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            Service Area
          </button>
          <button 
            onClick={() => scrollToSection('faq')}
            className="text-foreground/70 hover:text-foreground transition-colors"
          >
            FAQ
          </button>
          <a href="tel:7204876659" className="text-foreground font-semibold flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <span className="hidden lg:inline">(720) 487-6659</span>
          </a>
          <Button 
            onClick={onBookClick}
            className="bg-primary hover:bg-primary/90"
          >
            Get Quote
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <a href="tel:7204876659" className="text-foreground">
            <Phone className="h-5 w-5" />
          </a>
          <Button 
            onClick={onBookClick}
            size="sm"
            className="bg-primary hover:bg-primary/90"
          >
            Quote
          </Button>
        </div>
      </div>
    </header>
  );
}