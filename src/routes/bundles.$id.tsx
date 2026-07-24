import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, Gift } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/bundles/$id")({
  head: () => ({
    meta: [
      { title: "Bundle Details — Refresh Coffee" },
      { name: "description", content: "Coffee bundle details and items" },
    ],
  }),
  component: BundleDetail,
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
  fullDescription?: string;
  bestFor?: string;
}

const bundles: Bundle[] = [
  {
    id: "b1",
    name: "Perfect Start Bundle",
    description: "Everything you need to begin your coffee journey",
    fullDescription: "Perfect for someone starting their coffee adventure. This curated bundle includes three essential coffee experiences: the bold Classic Espresso, the smooth Silk Cappuccino, and the refreshing Cold Brew. Experience the full spectrum of coffee craftsmanship.",
    bestFor: "Coffee beginners, gift givers, explorers",
    items: ["Classic Espresso", "Silk Cappuccino", "Cold Brew"],
    price: 1040,
    savings: 85,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=700&h=700&fit=crop",
    icon: "☕",
    badge: "Popular",
  },
  {
    id: "b2",
    name: "Espresso Lover's Bundle",
    description: "For the serious espresso enthusiast",
    fullDescription: "Designed for those who live for espresso. Deep dive into our espresso mastery with Classic Espresso shots, smooth Flat White, decadent Caramel Latte, and an extra espresso shot to intensify your experience. Pure espresso bliss.",
    bestFor: "Espresso enthusiasts, coffee connoisseurs",
    items: ["Classic Espresso", "Flat White", "Caramel Latte", "Extra Espresso Shot"],
    price: 1475,
    savings: 120,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=700&h=700&fit=crop",
    icon: "🔥",
  },
  {
    id: "b3",
    name: "Brewing Master Bundle",
    description: "Pour over, drip, and specialty brewing collection",
    fullDescription: "Master the art of coffee brewing with four exceptional brewing methods. From the delicate Pour Over Ethiopia to the classic House Drip, smooth Cold Brew, and innovative Nitro Cold Brew. Explore brewing perfection.",
    bestFor: "Brewing enthusiasts, coffee artists",
    items: ["Pour Over — Ethiopia", "House Drip", "Cold Brew", "Nitro Cold Brew"],
    price: 1476,
    savings: 141,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&h=700&fit=crop",
    icon: "🌊",
  },
  {
    id: "b4",
    name: "Iced Coffee Bundle",
    description: "Perfect for summer refreshment",
    fullDescription: "Beat the heat with our iced coffee collection. Smooth Cold Brew, luxurious Iced Vanilla Latte, and innovative Nitro Cold Brew create the perfect summer lineup. Chill out, Refresh style.",
    bestFor: "Summer lovers, cold brew fans",
    items: ["Cold Brew", "Iced Vanilla Latte", "Nitro Cold Brew"],
    price: 1267,
    savings: 64,
    image: "https://images.unsplash.com/photo-1461988091159-192b6df7054f?w=700&h=700&fit=crop",
    icon: "❄️",
  },
  {
    id: "b5",
    name: "Bean Lover's Selection",
    description: "Three premium whole bean coffees",
    fullDescription: "For the home brewing enthusiast. Discover three world-class single origins and our signature blend. Our Refresh House Blend, Ethiopian Yirgacheffe, and Colombian Huila showcase the diversity of premium coffee sourcing.",
    bestFor: "Home brewers, bean enthusiasts, quality seekers",
    items: ["Refresh House Blend — 12oz", "Ethiopia Yirgacheffe", "Colombia Huila"],
    price: 4648,
    savings: 315,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&h=700&fit=crop",
    icon: "🌱",
    badge: "Best Value",
  },
  {
    id: "b6",
    name: "Office Team Bundle",
    description: "Keep your team energized and happy",
    fullDescription: "Energize your entire office with this team-friendly bundle. Triple servings of our most popular drinks ensure everyone stays happy and productive. Perfect for meetings, collaboration, or just keeping morale high.",
    bestFor: "Office teams, meetings, workplace happiness",
    items: ["Classic Espresso (x3)", "Silk Cappuccino (x3)", "House Drip (x3)"],
    price: 3080,
    savings: 245,
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&h=700&fit=crop",
    icon: "👥",
  },
  {
    id: "b7",
    name: "Gift Bundle — Premium",
    description: "The perfect coffee gift for the coffee lover in your life",
    fullDescription: "Show someone you care with this premium gift selection. Includes two exquisite single-origin coffees, a specialty cup, and elegant gift packaging. A gift that says 'I know you appreciate the finer things.'",
    bestFor: "Gift giving, coffee lovers, special occasions",
    items: ["Ethiopia Yirgacheffe", "Colombia Huila", "Specialty Cup", "Gift Box"],
    price: 3920,
    savings: 280,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700&h=700&fit=crop",
    icon: "🎁",
    badge: "Gift Ready",
  },
  {
    id: "b8",
    name: "Complete Experience Bundle",
    description: "Everything for the ultimate coffee experience",
    fullDescription: "The ultimate coffee lover's package. Includes a complete selection of our espresso drinks, premium whole beans, brewing guide, and premium packaging. Everything you need to become a home barista.",
    bestFor: "Ultimate coffee lovers, home baristas, complete experience seekers",
    items: ["All Espresso Drinks (x2)", "All Whole Beans (x2)", "Brewing Guide", "Premium Packaging"],
    price: 8999,
    savings: 1500,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&h=700&fit=crop",
    icon: "⭐",
    badge: "Most Savings",
  },
];

function BundleDetail() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/bundles/$id" });

  const bundle = bundles.find((b) => b.id === id);

  if (!bundle) {
    return (
      <div className="bg-background min-h-screen">
        <CoffeeNav />
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-semibold text-espresso">Bundle not found</h1>
          <button
            onClick={() => navigate({ to: "/bundles" })}
            className="mt-6 rounded-full bg-espresso px-7 py-3 text-sm font-semibold text-cream hover:bg-mocha"
          >
            Back to Bundles
          </button>
        </section>
        <CoffeeFooter />
      </div>
    );
  }

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Breadcrumb */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate({ to: "/bundles" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Bundles
          </button>
        </div>
      </section>

      {/* Bundle Details */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Section */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <img
                src={bundle.image}
                alt={bundle.name}
                className="h-96 w-full rounded-3xl object-cover shadow-2xl shadow-espresso/20"
              />
              {bundle.badge && (
                <span className="absolute -right-4 -top-4 rounded-full bg-caramel px-6 py-3 text-sm font-bold text-cream shadow-lg">
                  {bundle.badge}
                </span>
              )}
              <span className="absolute -bottom-8 -left-8 text-8xl opacity-20">{bundle.icon}</span>
            </div>
          </div>

          {/* Details Section */}
          <div>
            <h1 className="font-heading text-4xl font-semibold text-espresso md:text-5xl mb-4">
              {bundle.name}
            </h1>

            <p className="text-lg text-mocha/80 mb-6">{bundle.description}</p>

            {/* Full Description */}
            <div className="mb-8 rounded-2xl bg-cream p-6 border-l-4 border-caramel">
              <p className="text-mocha/80">{bundle.fullDescription}</p>
            </div>

            {/* Best For */}
            {bundle.bestFor && (
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-caramel mb-2">
                  Perfect For
                </p>
                <p className="text-mocha">{bundle.bestFor}</p>
              </div>
            )}

            {/* Pricing Section */}
            <div className="mb-8 rounded-2xl border border-border bg-foam p-6">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-sm text-mocha/70">Bundle Price</span>
                <span className="font-heading text-4xl font-semibold text-espresso">
                  ₹{bundle.price.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-caramel/10 px-4 py-3 border border-caramel/30">
                <span className="text-caramel font-semibold">You Save</span>
                <span className="font-heading text-2xl font-bold text-caramel">
                  ₹{bundle.savings.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Items List */}
            <div className="mb-8">
              <h3 className="font-heading text-lg font-semibold text-espresso mb-4">Bundle Includes</h3>
              <div className="space-y-3">
                {bundle.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-lg bg-cream p-4">
                    <Check className="h-5 w-5 text-caramel flex-shrink-0 mt-0.5" />
                    <span className="text-mocha font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate({ to: "/cart" })}
                className="flex-1 rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha hover:shadow-xl"
              >
                Add Bundle to Cart
              </button>
              <button
                onClick={() => navigate({ to: "/bundles" })}
                className="flex-1 rounded-full border border-espresso bg-cream px-8 py-4 text-lg font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
              >
                View All Bundles
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-2 gap-4 pt-8 border-t border-border">
              <div className="text-center">
                <p className="text-3xl mb-2">💝</p>
                <p className="text-sm font-semibold text-espresso">Great Value</p>
                <p className="text-xs text-mocha/70">Save up to ₹1,500</p>
              </div>
              <div className="text-center">
                <p className="text-3xl mb-2">🚚</p>
                <p className="text-sm font-semibold text-espresso">Free Shipping</p>
                <p className="text-xs text-mocha/70">On orders over ₹3,500</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Bundles */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-10">Other Popular Bundles</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bundles
              .filter((b) => b.id !== id)
              .slice(0, 4)
              .map((related) => (
                <div
                  key={related.id}
                  onClick={() => navigate({ to: `/bundles/${related.id}` })}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10"
                >
                  <div className="relative overflow-hidden h-40">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {related.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-caramel px-2 py-1 text-xs font-semibold text-cream">
                        {related.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-lg font-semibold text-espresso">{related.name}</h3>
                    <p className="mt-1 text-sm text-mocha/70">{related.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-heading font-semibold text-caramel">
                        ₹{related.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-semibold text-caramel">Save ₹{related.savings}</span>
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
