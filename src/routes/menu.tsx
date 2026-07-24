import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { menu, menuCategories } from "../lib/coffee-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Refresh Coffee" },
      {
        name: "description",
        content: "Explore our full menu of espresso drinks, hand-brewed coffee, cold brew, and fresh-roasted beans.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string>("All");
  const items = active === "All" ? menu : menu.filter((m) => m.category === active);

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Our Menu</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Something for every mood
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            From a bold morning espresso to a slow afternoon pour over — all made with beans we roast
            ourselves.
          </p>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                active === cat
                  ? "bg-espresso text-cream"
                  : "border border-border bg-foam text-mocha hover:border-caramel hover:text-caramel"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate({ to: `/product/${item.id}` })}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10 cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                    {item.tag}
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-foam/90 px-3 py-1 text-xs font-semibold text-mocha">
                  {item.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl font-semibold text-espresso">{item.name}</h3>
                  <span className="font-heading text-lg font-semibold text-caramel">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mocha/70">{item.description}</p>
                <div className="mt-5 flex gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ to: `/customize/${item.id}` });
                    }}
                    className="flex-1 rounded-full bg-caramel px-5 py-2.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-espresso"
                  >
                    Customize
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate({ to: "/cart" });
                    }}
                    className="flex-1 rounded-full bg-espresso px-5 py-2.5 text-center text-sm font-semibold text-cream transition-colors hover:bg-mocha"
                  >
                    Add to order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-cream px-6 py-8 text-center">
          <p className="text-mocha/80">
            Have a dietary need or a favorite you don't see?{" "}
            <span className="font-semibold text-espresso">Just ask a barista</span> — we love a custom
            order. Oat, almond, and soy milk always available.
          </p>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
