import { Link } from "@tanstack/react-router";
import { Coffee, Instagram, Twitter, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

export function CoffeeFooter() {
  return (
    <footer className="bg-espresso text-cream/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-caramel text-espresso">
                <Coffee className="h-5 w-5" />
              </span>
              <span className="font-heading text-2xl font-semibold tracking-tight text-cream">
                Refresh<span className="text-caramel"> Coffee</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-cream/70">
              Ethically sourced, expertly roasted, and made with love. Refresh your day, one cup at a time.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" aria-label="Instagram" className="text-cream/60 transition-colors hover:text-caramel">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-cream/60 transition-colors hover:text-caramel">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Facebook" className="text-cream/60 transition-colors hover:text-caramel">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-medium text-cream">Explore</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Our Menu", to: "/menu" },
                { label: "Shop Beans", to: "/shop" },
                { label: "Locations", to: "/locations" },
                { label: "Journal", to: "/journal" },
                { label: "Our Story", to: "/about" },
              ].map((i) => (
                <li key={i.label}>
                  <Link to={i.to} className="text-cream/70 transition-colors hover:text-caramel">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-medium text-cream">Support</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Visit Us", to: "/contact" },
                { label: "FAQ", to: "/faq" },
                { label: "Wholesale", to: "/wholesale" },
              ].map((i) => (
                <li key={i.label}>
                  <Link to={i.to} className="text-cream/70 transition-colors hover:text-caramel">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 text-sm text-cream/70">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-caramel" /> Mon–Fri: 6:30a – 8:00p
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-caramel" /> Sat–Sun: 7:30a – 9:00p
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-heading text-lg font-medium text-cream">Visit Us</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                <span>84 Maple Street, Portland, OR 97205</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-caramel" />
                <span>+1 (503) 555-BREW</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-caramel" />
                <span>hello@refreshcoffee.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 md:flex-row">
          <p className="text-xs text-cream/60">
            &copy; {new Date().getFullYear()} Refresh Coffee. All rights reserved.
          </p>
          <p className="text-xs text-cream/60">Roasted fresh in Portland, Oregon.</p>
        </div>
      </div>
    </footer>
  );
}
