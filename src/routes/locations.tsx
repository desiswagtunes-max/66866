import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Clock, Phone, Star } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { locations } from "../lib/coffee-data";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Locations — Refresh Coffee" },
      { name: "description", content: "Find a Refresh Coffee café near you. Four locations across Portland, Oregon." },
    ],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Locations</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Find your neighborhood café
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Four cafés across Portland, each with the same fresh-roasted beans and friendly faces.
          </p>
        </div>
      </section>

      {/* Location cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="group overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:shadow-xl hover:shadow-espresso/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {loc.flagship && (
                  <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                    <Star className="h-3 w-3 fill-caramel text-caramel" /> Flagship
                  </span>
                )}
              </div>
              <div className="p-7">
                <h3 className="font-heading text-2xl font-semibold text-espresso">{loc.name}</h3>
                <ul className="mt-4 space-y-3 text-sm text-mocha/80">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                    <span>
                      {loc.address}
                      <br />
                      {loc.city}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                    <span>{loc.hours}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-caramel" />
                    <span>{loc.phone}</span>
                  </li>
                </ul>
                <div className="mt-6 flex gap-3">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(loc.address + " " + loc.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
                  >
                    Get directions
                  </a>
                  <Link
                    to="/menu"
                    className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-cream"
                  >
                    View menu
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-espresso px-8 py-14 text-center">
          <h2 className="font-heading text-3xl font-semibold text-cream md:text-4xl">
            Can't make it in? We'll come to you.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-cream/70">
            Order our fresh-roasted beans online and have them delivered to your door.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex rounded-full bg-caramel px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-latte"
          >
            Shop beans online
          </Link>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
