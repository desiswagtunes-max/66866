import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Coffee } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Shop", to: "/shop" },
  { label: "Locations", to: "/locations" },
  { label: "Journal", to: "/journal" },
  { label: "Our Story", to: "/about" },
];

export function CoffeeNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-foam/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream">
            <Coffee className="h-5 w-5" />
          </span>
          <span className="font-heading text-2xl font-semibold tracking-tight text-espresso">
            Refresh<span className="text-caramel"> Coffee</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-mocha transition-colors hover:text-caramel [&.active]:text-caramel"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/menu"
            className="rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
          >
            Order Now
          </Link>
        </div>

        <button
          className="text-espresso md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-foam md:hidden">
          <div className="flex flex-col px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-mocha hover:text-caramel"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/menu"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-espresso px-5 py-2.5 text-center text-sm font-semibold text-cream"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
