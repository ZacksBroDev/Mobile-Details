import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface MobileCTABarProps {
  onBookClick: () => void;
}

export function MobileCTABar({ onBookClick }: MobileCTABarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-border shadow-lg md:hidden">
      <div className="grid grid-cols-3 gap-2 p-3">
        <a
          href="sms:7204876659"
          className="flex flex-col items-center justify-center gap-1 py-3 rounded-lg hover:bg-secondary transition-colors"
        >
          <MessageCircle className="h-5 w-5 text-foreground" />
          <span className="text-xs text-foreground/70">Text</span>
        </a>
        <a
          href="tel:7204876659"
          className="flex flex-col items-center justify-center gap-1 py-3 rounded-lg hover:bg-secondary transition-colors"
        >
          <Phone className="h-5 w-5 text-foreground" />
          <span className="text-xs text-foreground/70">Call</span>
        </a>
        <button
          onClick={onBookClick}
          className="flex flex-col items-center justify-center gap-1 py-3 rounded-lg bg-primary hover:bg-primary/90 transition-colors"
        >
          <Calendar className="h-5 w-5 text-white" />
          <span className="text-xs text-white">Quote</span>
        </button>
      </div>
    </div>
  );
}