import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Star, Check, ShoppingBag } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { shopProducts } from "../lib/coffee-data";

export const Route = createFileRoute("/shop-product/$id")({
  head: () => ({
    meta: [
      { title: "Coffee Beans — Refresh Coffee" },
      { name: "description", content: "Premium coffee beans product details" },
    ],
  }),
  component: ShopProductDescription,
});

function ShopProductDescription() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/shop-product/$id" });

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

      {/* Breadcrumb */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate({ to: "/shop" })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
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
                Whole Bean Coffee
              </span>
              {product.tag && (
                <span className="rounded-full border border-caramel px-4 py-1.5 text-sm font-semibold text-caramel">
                  {product.tag}
                </span>
              )}
            </div>

            <h1 className="font-heading text-5xl font-semibold text-espresso mb-2">
              {product.name}
            </h1>

            <p className="text-sm font-semibold uppercase tracking-widest text-caramel mb-4">
              {product.origin}
            </p>

            <div className="mb-6 flex items-center gap-4">
              <div className="flex text-caramel">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="text-sm font-semibold text-mocha">(287 customer reviews)</span>
            </div>

            <div className="mb-8 rounded-2xl bg-cream p-6 border-l-4 border-caramel">
              <p className="text-lg text-mocha/80">
                Premium single-origin coffee, freshly roasted and shipped within 48 hours of roasting. Sourced directly from our farming partners with fair trade practices.
              </p>
            </div>

            {/* Price */}
            <div className="mb-8 rounded-2xl border border-border bg-foam p-6">
              <span className="text-sm text-mocha/70">Price</span>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-heading text-4xl font-semibold text-espresso">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-mocha/70">
                  per bag (₹{(product.price / 12).toLocaleString("en-IN", { maximumFractionDigits: 0 })} per oz)
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-8 space-y-3">
              <h3 className="font-heading text-lg font-semibold text-espresso">Why you'll love it</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Freshly roasted in small batches</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Direct trade sourced from farmers we know</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Shipped within 48 hours of roasting</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-caramel flex-shrink-0" />
                  <span className="text-mocha">Perfect for home brewing at your own pace</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate({ to: "/cart" })}
                className="flex-1 rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha"
              >
                Add to Cart — ₹{product.price.toLocaleString("en-IN")}
              </button>
              <button
                onClick={() => navigate({ to: "/shop" })}
                className="flex-1 rounded-full border border-espresso bg-cream px-8 py-4 text-lg font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
              >
                View Shop
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-3">
            {/* Tasting Notes */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Tasting Notes</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Flavor Profile</p>
                  <p className="text-mocha">{product.notes}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Roast Level</p>
                  <p className="text-mocha">{product.roast} Roast</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Weight</p>
                  <p className="text-mocha">{product.weight}</p>
                </div>
              </div>
            </div>

            {/* Brewing Info */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Brewing Guide</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Grind Size</p>
                  <p className="text-mocha">Medium-fine for pour over, espresso fine for espresso machines</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Water Temperature</p>
                  <p className="text-mocha">195-205°F (90-96°C)</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Brew Time</p>
                  <p className="text-mocha">3-4 minutes for optimal extraction</p>
                </div>
              </div>
            </div>

            {/* Storage */}
            <div>
              <h3 className="font-heading text-xl font-semibold text-espresso mb-4">Storage Tips</h3>
              <div className="rounded-xl bg-foam p-6 space-y-3">
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Freshness Peak</p>
                  <p className="text-mocha">3-4 weeks after roast date</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Storage Method</p>
                  <p className="text-mocha">Airtight container, cool & dark place</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-caramel mb-1">Roast Date</p>
                  <p className="text-mocha">Stamped on every bag</p>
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
            <p className="font-semibold text-espresso mb-2">"Fresh and flavorful!"</p>
            <p className="text-sm text-mocha mb-3">
              These beans arrived so fresh the bag was still puffed. Amazing flavor profile and great value.
            </p>
            <p className="text-xs font-semibold text-mocha/70">— Lisa T., Verified Customer</p>
          </div>

          <div className="rounded-xl border border-border bg-foam p-6">
            <div className="mb-4 flex text-caramel">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-semibold text-espresso mb-2">"Home brewing perfection"</p>
            <p className="text-sm text-mocha mb-3">
              Perfect for my morning pour overs. The tasting notes are exactly what you get in the cup.
            </p>
            <p className="text-xs font-semibold text-mocha/70">— Robert G., Verified Customer</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-4">Ready to brew?</h2>
          <p className="mx-auto max-w-xl text-lg text-mocha/70 mb-8">
            Add these premium beans to your cart and enjoy fresh roasted coffee at home.
          </p>
          <button
            onClick={() => navigate({ to: "/cart" })}
            className="rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha inline-flex items-center gap-2"
          >
            <ShoppingBag className="h-5 w-5" />
            Add to Cart — ₹{product.price.toLocaleString("en-IN")}
          </button>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
