import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Star, Leaf, Zap } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { shopProducts } from "../lib/coffee-data";

export const Route = createFileRoute("/shop/$id")({
  head: () => ({
    meta: [
      { title: "Coffee Beans — Refresh Coffee" },
      { name: "description", content: "Premium coffee beans" },
    ],
  }),
  component: ShopProductDetail,
});

function ShopProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/shop/$id" });

  const product = shopProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="bg-background min-h-screen">
        <CoffeeNav />
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-semibold text-espresso">Product not found</h1>
          <button
            onClick={() => navigate({ to: "/shop" })}
            className="mt-6 rounded-full bg-espresso px-7 py-3 text-sm font-semibold text-cream hover:bg-mocha"
          >
            Back to Shop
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
            onClick={() => navigate({ to: "/shop" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </button>
        </div>
      </section>

      {/* Product detail */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="flex items-center">
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full rounded-2xl object-cover shadow-xl shadow-espresso/20"
            />
          </div>

          {/* Details */}
          <div>
            {product.tag && (
              <span className="inline-block rounded-full bg-espresso px-4 py-1.5 text-sm font-semibold text-cream mb-4">
                {product.tag}
              </span>
            )}

            <p className="text-xs font-semibold uppercase tracking-widest text-caramel mb-2">
              {product.origin}
            </p>

            <h1 className="font-heading text-4xl font-semibold text-espresso md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex text-caramel">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-mocha/70">(287 reviews)</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-semibold text-espresso">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-mocha/70">per bag (₹{(product.price / 12).toLocaleString('en-IN', {maximumFractionDigits: 0})} per oz)</span>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-mocha/80">
              Premium single-origin coffee, freshly roasted and shipped within 48 hours of roasting.
              Sourced directly from our farming partners with fair trade practices.
            </p>

            {/* Specs */}
            <div className="mt-8 space-y-4 rounded-2xl bg-cream p-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">☕</span>
                <div>
                  <p className="font-semibold text-espresso">Roast Level</p>
                  <p className="text-sm text-mocha/70">{product.roast} Roast</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">📦</span>
                <div>
                  <p className="font-semibold text-espresso">Weight</p>
                  <p className="text-sm text-mocha/70">{product.weight}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">👃</span>
                <div>
                  <p className="font-semibold text-espresso">Tasting Notes</p>
                  <p className="text-sm text-mocha/70">{product.notes}</p>
                </div>
              </div>
            </div>

            {/* Brewing info */}
            <div className="mt-8 rounded-2xl border border-border bg-foam p-6">
              <h3 className="font-heading text-lg font-semibold text-espresso mb-4">Brewing Guide</h3>
              <div className="space-y-3 text-sm text-mocha/80">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-caramel flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-espresso">Grind Size</p>
                    <p>Medium-fine for pour over, espresso fine for espresso machines</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Leaf className="h-5 w-5 text-caramel flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-espresso">Water Temperature</p>
                    <p>195-205°F (90-96°C) for optimal extraction</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Add to cart button */}
            <button
              onClick={() => navigate({ to: "/cart" })}
              className="mt-8 w-full rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Add to Cart — ₹{product.price.toLocaleString('en-IN')}
            </button>

            {/* Additional info */}
            <div className="mt-4 space-y-2 text-center text-sm text-mocha/70">
              <p>🚚 Free shipping on orders over ₹3,500</p>
              <p>📅 Roasted fresh within 48 hours of order</p>
              <p>♻️ Recyclable and compostable packaging</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-10">Explore More</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shopProducts.filter((p) => p.id !== id).slice(0, 4).map((related) => (
              <div
                key={related.id}
                onClick={() => navigate({ to: `/shop/${related.id}` })}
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
                  <p className="text-xs font-semibold uppercase tracking-widest text-caramel">{related.origin}</p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-espresso">{related.name}</h3>
                  <p className="mt-1 text-sm text-mocha/70">{related.roast} Roast</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-heading font-semibold text-caramel">
                      ₹{related.price.toLocaleString('en-IN')}
                    </span>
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
