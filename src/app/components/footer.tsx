import { Phone, Instagram, Mail } from "lucide-react";

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <img
              src="figma:asset/a94c8a503c789b40706180782a492242c0a42759.png"
              alt="Mobile Details Logo"
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-white/70 mb-4 max-w-sm">
              Premium mobile detailing in Denver. Ceramic coatings, paint
              correction, and interior details — we come to you!
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:7204876659"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>(720) 487-6659</span>
              </a>
              <a
                href="https://instagram.com/mobile_details_co"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4 text-primary" />
                <span>@mobile_details_co</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("reviews")}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("service-area")}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Service Area
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("faq")}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={onBookClick}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  Get Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-white/70">Ceramic Coating</li>
              <li className="text-white/70">Paint Correction</li>
              <li className="text-white/70">Interior Detail</li>
              <li className="text-white/70">Pet Hair Removal</li>
              <li className="text-white/70">Engine Bay Detail</li>
              <li className="text-white/70">Headlight Restoration</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Mobile Details. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
