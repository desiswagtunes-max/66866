import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, Truck, RefreshCw } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { shopProducts } from "../lib/coffee-data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Beans — Refresh Coffee" },
      {
        name: "description",
        content: "Shop fresh-roasted single origins and blends. Whole bean coffee shipped within 48 hours of roasting.",
      },
    ],
  }),
  component: ShopPage,
});

const roasts = ["All", "Light", "Medium", "Medium-Dark", "Dark"] as const;

function ShopPage() {
  const navigate = useNavigate();
  const [roast, setRoast] = useState<string>("All");
  const items = roast === "All" ? shopProducts : shopProducts.filter((p) => p.roast === roast);

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">The Shop</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Fresh-roasted beans, shipped to you
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Every bag is roasted in small batches and shipped within 48 hours. Free shipping on orders
            over $35.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="border-b border-border bg-foam">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: Truck, title: "Free shipping over $35", text: "Carbon-neutral, 2–4 day delivery" },
            { icon: RefreshCw, title: "Subscribe & save 10%", text: "Pause or cancel anytime" },
            { icon: ShoppingBag, title: "Roasted to order", text: "Shipped within 48 hours" },
          ].map((p) => (
            <div key={p.title} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso text-cream">
                <p.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-espresso">{p.title}</p>
                <p className="text-sm text-mocha/70">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter + grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-semibold text-mocha/70">Roast:</span>
          {roasts.map((r) => (
            <button
              key={r}
              onClick={() => setRoast(r)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                roast === r
                  ? "bg-espresso text-cream"
                  : "border border-border bg-foam text-mocha hover:border-caramel hover:text-caramel"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate({ to: `/shop-product/${item.id}` })}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10 cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-caramel">{item.origin}</p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-espresso">{item.name}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-mocha">
                    {item.roast} Roast
                  </span>
                  <span className="text-xs text-mocha/60">{item.weight}</span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mocha/70">{item.notes}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-heading text-xl font-semibold text-espresso">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <button
                    onClick={() => navigate({ to: "/cart" })}
                    className="rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha text-center"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
