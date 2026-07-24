import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Star, Check, ShoppingBag } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { menu } from "../lib/coffee-data";

export const Route = createFileRoute("/product/$id")({
  head: () => ({
    meta: [
      { title: "Product Description — Refresh Coffee" },
      { name: "description", content: "Coffee product details and information" },
    ],
  }),
  component: ProductDescription,
});

function ProductDescription() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/product/$id" });

  const product = menu.find((m) => m.id === id);

  if (!product) {
    return (
      <div className="bg-background min-h-screen">
        <CoffeeNav />
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-semibold text-espresso">Product not found</h1>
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

      {/* Breadcrumb */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </button>
        </div>
      </section>

      {/* Product Header */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full rounded-3xl object-cover shadow-2xl shadow-espresso/20"
            />
          </div>

          {/* Info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-full bg-caramel px-4 py-1.5 text-sm font-semibold text-cream">
                {product.category}
              </span>
              {product.tag && (
                <span className="rounded-full border border-caramel px-4 py-1.5 text-sm font-semibold text-caramel">
                  {product.tag}
                </span>
              )}
            </div>

            <h1 className="font-heading text-5xl font-semibold text-espresso mb-4">
              {product.name}
            </h1>

            <div className="mb-6 flex items-center gap-4">
              <div className="flex text-caramel">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="text-sm font-semibold text-mocha">(247 customer reviews)</span>
            </div>

            <div className="mb-8 rounded-2xl bg-cream p-6 border-l-4 border-caramel">
              <p className="text-lg text-mocha/80">{product.description}</p>
            </div>

            {/* Price */}
            <div className="mb-8 rounded-2xl border border-border bg-foam p-6">
              <span className="text-sm text-mocha/70">Price</span>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-heading text-4xl font-semibold text-espresso">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-mocha/70">per serving</span>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-8 space-y-3">
              <h3 className="font-heading text-lg font-semibold text-espresso">Why you'll love it</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Freshly brewed daily by expert baristas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Made with ethically sourced, premium beans</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Consistent quality and taste every time</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Available hot or customized to your preference</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate({ to: `/customize/${product.id}` })}
                className="flex-1 rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha"
              >
                Customize & Order
              </button>
              <button
                onClick={() => navigate({ to: "/menu" })}
                className="flex-1 rounded-full border border-espresso bg-cream px-8 py-4 text-lg font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            {/* Taste Profile */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Taste Profile</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Flavor Notes</p>
                  <p className="text-mocha">Rich, full-bodied with hints of chocolate and caramel</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Acidity</p>
                  <p className="text-mocha">Balanced and smooth</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Body</p>
                  <p className="text-mocha">Medium-full bodied</p>
                </div>
              </div>
            </div>

            {/* Brewing Info */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Best Enjoyed</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Temperature</p>
                  <p className="text-mocha">65-70°C (150-160°F)</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Timing</p>
                  <p className="text-mocha">Best within 3 minutes of preparation</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Serving Size</p>
                  <p className="text-mocha">8-12 oz cup</p>
                </div>
              </div>
            </div>

            {/* Pairing */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Perfect Pairings</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Food</p>
                  <p className="text-mocha">Pastries, croissants, cookies</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Time of Day</p>
                  <p className="text-mocha">Morning or afternoon pick-me-up</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Mood</p>
                  <p className="text-mocha">When you need a bold pick-me-up</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold text-espresso mb-8">Customer Reviews</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-foam p-6">
            <div className="mb-4 flex text-caramel">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-semibold text-espresso mb-2">"Best coffee in Portland!"</p>
            <p className="text-sm text-mocha mb-3">
              I've tried countless coffee shops, and this is hands down the best. The flavor is incredible.
            </p>
            <p className="text-xs font-semibold text-mocha/70">— Sarah M., Verified Customer</p>
          </div>

          <div className="rounded-xl border border-border bg-foam p-6">
            <div className="mb-4 flex text-caramel">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-semibold text-espresso mb-2">"Consistently excellent"</p>
            <p className="text-sm text-mocha mb-3">
              Every time I order, the quality is perfect. Worth every rupee spent. Highly recommended!
            </p>
            <p className="text-xs font-semibold text-mocha/70">— James K., Verified Customer</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-4">Ready to order?</h2>
          <p className="mx-auto max-w-xl text-lg text-mocha/70 mb-8">
            Customize this coffee exactly how you like it and add it to your cart.
          </p>
          <button
            onClick={() => navigate({ to: `/customize/${product.id}` })}
            className="rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha inline-flex items-center gap-2"
          >
            <ShoppingBag className="h-5 w-5" />
            Customize Now — ₹{product.price.toLocaleString("en-IN")}
          </button>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
