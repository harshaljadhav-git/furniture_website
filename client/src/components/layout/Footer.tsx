import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-display text-xl font-bold">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold tracking-tight">
                  Teak & Craft
                </span>
                <span className="text-xs text-background/60 tracking-widest uppercase">
                  Fine Furniture
                </span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Crafting premium teak wood furniture with generations of expertise. 
              Each piece tells a story of tradition, quality, and timeless design.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="link-social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="link-social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-green-500 transition-colors" data-testid="link-social-whatsapp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/products", label: "Our Collection" },
                { href: "/about", label: "About Us" },
                { href: "/gallery", label: "Project Gallery" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-background/70 hover:text-accent transition-colors text-sm"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-3">
              {[
                "Sofas & Lounges",
                "Beds & Frames",
                "Dining Tables",
                "Chairs & Seating",
                "Cabinets & Storage",
                "Outdoor Furniture",
              ].map((category) => (
                <li key={category}>
                  <Link 
                    href="/products" 
                    className="text-background/70 hover:text-accent transition-colors text-sm"
                    data-testid={`link-footer-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  123 Furniture Lane, Jepara<br />
                  Central Java, Indonesia 59411
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+62123456789" className="text-background/70 hover:text-accent transition-colors text-sm" data-testid="link-phone">
                  +62 123 456 789
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:info@teakcraft.com" className="text-background/70 hover:text-accent transition-colors text-sm" data-testid="link-email">
                  info@teakcraft.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2024 Teak & Craft. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/50">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
