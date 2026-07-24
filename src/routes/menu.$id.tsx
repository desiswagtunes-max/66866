import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Star } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { menu } from "../lib/coffee-data";

export const Route = createFileRoute("/menu/$id")({
  head: () => ({
    meta: [
      { title: "Menu Item — Refresh Coffee" },
      { name: "description", content: "Coffee menu item details" },
    ],
  }),
  component: MenuItemDetail,
});

function MenuItemDetail() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/menu/$id" });

  const item = menu.find((m) => m.id === id);

  if (!item) {
    return (
      <div className="bg-background min-h-screen">
        <CoffeeNav />
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-semibold text-espresso">Item not found</h1>
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="mt-6 rounded-full bg-espresso px-7 py-3 text-sm font-semibold text-cream hover:bg-mocha"
          >
            Back to Menu
          </button>
        </section>
        <CoffeeFooter />
      </div>
    );
  }

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Back button */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </button>
        </div>
      </section>

      {/* Product detail */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="flex items-center">
            <img
              src={item.image}
              alt={item.name}
              className="h-96 w-full rounded-2xl object-cover shadow-xl shadow-espresso/20"
            />
          </div>

          {/* Details */}
          <div>
            {item.tag && (
              <span className="inline-block rounded-full bg-espresso px-4 py-1.5 text-sm font-semibold text-cream mb-4">
                {item.tag}
              </span>
            )}

            <h1 className="font-heading text-4xl font-semibold text-espresso md:text-5xl">
              {item.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex text-caramel">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-mocha/70">(143 reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-semibold text-espresso">
                ₹{item.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-mocha/70">Perfect size for any moment</span>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-mocha/80">
              {item.description}
            </p>

            {/* Flavor notes */}
            <div className="mt-8 rounded-2xl bg-cream p-6">
              <h3 className="font-heading text-lg font-semibold text-espresso mb-4">Flavor Profile</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">☕</span>
                  <span className="text-mocha">Rich, full-bodied with velvety crema</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🍫</span>
                  <span className="text-mocha">Notes of dark chocolate and cocoa</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⭐</span>
                  <span className="text-mocha">Balanced sweetness with lingering finish</span>
                </div>
              </div>
            </div>

            {/* Brewing info */}
            <div className="mt-8 rounded-2xl border border-border bg-foam p-6">
              <h3 className="font-heading text-lg font-semibold text-espresso mb-4">How to Enjoy</h3>
              <ul className="space-y-3 text-sm text-mocha/80">
                <li className="flex gap-3">
                  <span className="font-semibold text-espresso min-w-20">Temperature:</span>
                  <span>65-70°C (150-160°F)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-espresso min-w-20">Ratio:</span>
                  <span>1:2 espresso to milk or water</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-espresso min-w-20">Time:</span>
                  <span>Best enjoyed within 3 minutes of preparation</span>
                </li>
              </ul>
            </div>

            {/* Add to order button */}
            <button
              onClick={() => navigate({ to: "/cart" })}
              className="mt-8 w-full rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Add to Order — ₹{item.price.toLocaleString('en-IN')}
            </button>

            {/* Additional info */}
            <p className="mt-4 text-center text-sm text-mocha/70">
              Made fresh daily. Crafted with care by our expert baristas.
            </p>
          </div>
        </div>
      </section>

      {/* Related items */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-10">Try These Too</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menu.filter((m) => m.id !== id && m.category === item.category).slice(0, 3).map((related) => (
              <div
                key={related.id}
                onClick={() => navigate({ to: `/menu/${related.id}` })}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.name}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-lg font-semibold text-espresso">{related.name}</h3>
                  <p className="mt-1 text-sm text-mocha/70">{related.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-heading font-semibold text-caramel">
                      ₹{related.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-mocha/60">{related.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
