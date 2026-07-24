import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Gift, Users } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/bundles")({
  head: () => ({
    meta: [
      { title: "Bundles & Sets — Refresh Coffee" },
      { name: "description", content: "Coffee bundles and gift sets" },
    ],
  }),
  component: BundlesPage,
});

interface Bundle {
  id: string;
  name: string;
  description: string;
  items: string[];
  price: number;
  savings: number;
  image: string;
  icon: string;
  badge?: string;
}

const bundles: Bundle[] = [
  {
    id: "b1",
    name: "Perfect Start Bundle",
    description: "Everything you need to begin your coffee journey",
    items: ["Classic Espresso", "Silk Cappuccino", "Cold Brew"],
    price: 1040,
    savings: 85,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop",
    icon: "☕",
    badge: "Popular",
  },
  {
    id: "b2",
    name: "Espresso Lover's Bundle",
    description: "For the serious espresso enthusiast",
    items: ["Classic Espresso", "Flat White", "Caramel Latte", "Extra Espresso Shot"],
    price: 1475,
    savings: 120,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&h=600&fit=crop",
    icon: "🔥",
  },
  {
    id: "b3",
    name: "Brewing Master Bundle",
    description: "Pour over, drip, and specialty brewing collection",
    items: ["Pour Over — Ethiopia", "House Drip", "Cold Brew", "Nitro Cold Brew"],
    price: 1476,
    savings: 141,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    icon: "🌊",
  },
  {
    id: "b4",
    name: "Iced Coffee Bundle",
    description: "Perfect for summer refreshment",
    items: ["Cold Brew", "Iced Vanilla Latte", "Nitro Cold Brew"],
    price: 1267,
    savings: 64,
    image: "https://images.unsplash.com/photo-1461988091159-192b6df7054f?w=600&h=600&fit=crop",
    icon: "❄️",
  },
  {
    id: "b5",
    name: "Bean Lover's Selection",
    description: "Three premium whole bean coffees",
    items: ["Refresh House Blend — 12oz", "Ethiopia Yirgacheffe", "Colombia Huila"],
    price: 4648,
    savings: 315,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=600&fit=crop",
    icon: "🌱",
    badge: "Best Value",
  },
  {
    id: "b6",
    name: "Office Team Bundle",
    description: "Keep your team energized and happy",
    items: ["Classic Espresso (x3)", "Silk Cappuccino (x3)", "House Drip (x3)"],
    price: 3080,
    savings: 245,
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=600&fit=crop",
    icon: "👥",
  },
  {
    id: "b7",
    name: "Gift Bundle — Premium",
    description: "The perfect coffee gift for the coffee lover in your life",
    items: ["Ethiopia Yirgacheffe", "Colombia Huila", "Specialty Cup", "Gift Box"],
    price: 3920,
    savings: 280,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=600&fit=crop",
    icon: "🎁",
    badge: "Gift Ready",
  },
  {
    id: "b8",
    name: "Complete Experience Bundle",
    description: "Everything for the ultimate coffee experience",
    items: ["All Espresso Drinks (x2)", "All Whole Beans (x2)", "Brewing Guide", "Premium Packaging"],
    price: 8999,
    savings: 1500,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=600&fit=crop",
    icon: "⭐",
    badge: "Most Savings",
  },
];

function BundlesPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Bundles & Sets</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Curated Collections
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Pre-curated bundles of your favorite drinks and beans. Save more when you buy together.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="border-b border-border bg-foam">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-espresso text-cream text-xl">
              <Gift className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold text-espresso">Perfect for Gifts</p>
              <p className="text-sm text-mocha/70">Thoughtfully curated selections</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-espresso text-cream text-xl">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold text-espresso">Save Money</p>
              <p className="text-sm text-mocha/70">Up to ₹1,500 in savings</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-espresso text-cream text-xl">
              <Users className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold text-espresso">Team Friendly</p>
              <p className="text-sm text-mocha/70">Perfect for offices & groups</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bundles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {bundles.map((bundle) => (
            <div
              key={bundle.id}
              onClick={() => navigate({ to: `/bundles/${bundle.id}` })}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10 cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={bundle.image}
                  alt={bundle.name}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {bundle.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-caramel px-3 py-1 text-xs font-semibold text-cream">
                    {bundle.badge}
                  </span>
                )}
                <span className="absolute right-4 top-4 text-3xl">{bundle.icon}</span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-semibold text-espresso">{bundle.name}</h3>
                <p className="mt-2 text-sm text-mocha/70">{bundle.description}</p>

                {/* Items List */}
                <div className="mt-4 space-y-2 rounded-lg bg-cream p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-caramel">Includes:</p>
                  <ul className="space-y-1 text-sm text-mocha">
                    {bundle.items.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Savings Badge */}
                <div className="mt-4 rounded-lg border border-caramel/30 bg-caramel/10 px-3 py-2 text-center">
                  <p className="text-xs text-caramel/70">Save</p>
                  <p className="font-heading text-lg font-semibold text-caramel">
                    ₹{bundle.savings.toLocaleString("en-IN")}
                  </p>
                </div>

                {/* Price & Button */}
                <div className="mt-6 flex flex-col gap-3 border-t border-border pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-mocha/70">Bundle Price</span>
                    <span className="font-heading text-2xl font-semibold text-espresso">
                      ₹{bundle.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ to: `/bundles/${bundle.id}` });
                      }}
                      className="flex-1 rounded-full border border-caramel bg-cream px-4 py-3 text-center text-sm font-semibold text-caramel transition-all hover:bg-caramel hover:text-cream"
                    >
                      View Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate({ to: "/cart" });
                      }}
                      className="flex-1 rounded-full bg-espresso px-4 py-3 text-center font-semibold text-cream transition-all hover:bg-mocha"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-4">Can't find the perfect bundle?</h2>
          <p className="mx-auto max-w-xl text-lg text-mocha/70 mb-8">
            Build your own custom bundle by selecting individual items from our menu and shop.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate({ to: "/menu" })}
              className="rounded-full border border-espresso bg-cream px-8 py-3 font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
            >
              Browse Menu
            </button>
            <button
              onClick={() => navigate({ to: "/shop" })}
              className="rounded-full bg-espresso px-8 py-3 font-semibold text-cream transition-all hover:bg-mocha"
            >
              Shop Beans
            </button>
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
