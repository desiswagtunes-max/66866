import { createFileRoute, useParams, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Plus, Minus } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { menu } from "../lib/coffee-data";

export const Route = createFileRoute("/customize/$id")({
  head: () => ({
    meta: [
      { title: "Product Details — Refresh Coffee" },
      { name: "description", content: "Customize your coffee" },
    ],
  }),
  component: ProductCustomize,
});

function ProductCustomize() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/customize/$id" });

  const product = menu.find((m) => m.id === id);

  // Customization state
  const [size, setSize] = useState("Medium");
  const [milk, setMilk] = useState("Regular");
  const [sugar, setSugar] = useState("Normal");
  const [espresso, setEspresso] = useState(false);
  const [toppings, setToppings] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [instructions, setInstructions] = useState("");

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

  const priceModifier = size === "Small" ? -20 : size === "Large" ? 30 : 0;
  const totalPrice = (product.price + priceModifier) * quantity;

  const toggleTopping = (topping: string) => {
    setToppings((prev) =>
      prev.includes(topping) ? prev.filter((t) => t !== topping) : [...prev, topping]
    );
  };

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Breadcrumb */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-mocha/70">
            <button
              onClick={() => navigate({ to: "/menu" })}
              className="font-semibold text-caramel hover:text-espresso"
            >
              Menu
            </button>
            <span>→</span>
            <button
              onClick={() => navigate({ to: "/menu" })}
              className="font-semibold text-caramel hover:text-espresso"
            >
              {product.category}
            </button>
            <span>→</span>
            <span className="font-semibold text-espresso">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Section */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full rounded-3xl object-cover shadow-2xl shadow-espresso/20"
            />
          </div>

          {/* Customization Section */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-caramel mb-3">
              {product.category}
            </p>

            <h1 className="font-heading text-4xl font-semibold text-espresso md:text-5xl mb-4">
              {product.name}
            </h1>

            <p className="text-lg text-mocha/80 mb-6">{product.description}</p>

            <div className="mb-8 flex items-baseline gap-3 border-b border-border pb-8">
              <span className="font-heading text-3xl font-semibold text-espresso">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-mocha/70">
                (₹{(product.price + priceModifier).toLocaleString("en-IN")} per cup × {quantity})
              </span>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="mb-4 font-heading text-lg font-semibold text-espresso">Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {["Small", "Medium", "Large"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                      size === s
                        ? "bg-espresso text-cream shadow-lg"
                        : "border border-border bg-foam text-mocha hover:border-caramel"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Milk Choice */}
            <div className="mb-8">
              <h3 className="mb-4 font-heading text-lg font-semibold text-espresso">Milk</h3>
              <div className="grid grid-cols-2 gap-3">
                {["Regular", "Oat", "Almond", "Soy"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMilk(m)}
                    className={`rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                      milk === m
                        ? "bg-espresso text-cream shadow-lg"
                        : "border border-border bg-foam text-mocha hover:border-caramel"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Sugar Level */}
            <div className="mb-8">
              <h3 className="mb-4 font-heading text-lg font-semibold text-espresso">Sugar</h3>
              <div className="grid grid-cols-3 gap-3">
                {["Less", "Normal", "Extra"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSugar(s)}
                    className={`rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                      sugar === s
                        ? "bg-espresso text-cream shadow-lg"
                        : "border border-border bg-foam text-mocha hover:border-caramel"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Espresso Shot */}
            <div className="mb-8 flex items-center justify-between rounded-lg border border-border bg-foam p-4">
              <div>
                <p className="font-semibold text-espresso">Extra Espresso Shot</p>
                <p className="text-sm text-mocha/70">Add intensity to your drink</p>
              </div>
              <button
                onClick={() => setEspresso(!espresso)}
                className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                  espresso
                    ? "bg-espresso text-cream"
                    : "border border-border bg-cream text-mocha hover:border-caramel"
                }`}
              >
                {espresso ? "✓ Added" : "Add"}
              </button>
            </div>

            {/* Syrups & Toppings */}
            <div className="mb-8">
              <h3 className="mb-4 font-heading text-lg font-semibold text-espresso">
                Syrups & Toppings
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["Vanilla Syrup", "Caramel Drizzle", "Cinnamon", "Cocoa Dust", "Whipped Cream", "Chocolate Chips"].map(
                  (topping) => (
                    <button
                      key={topping}
                      onClick={() => toggleTopping(topping)}
                      className={`rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                        toppings.includes(topping)
                          ? "bg-caramel text-cream shadow-lg"
                          : "border border-border bg-foam text-mocha hover:border-caramel"
                      }`}
                    >
                      {toppings.includes(topping) ? "✓ " : ""}{topping}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Special Instructions */}
            <div className="mb-8">
              <h3 className="mb-3 font-heading text-lg font-semibold text-espresso">
                Special Instructions
              </h3>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Any special requests? (e.g., extra hot, light foam, etc.)"
                className="w-full rounded-xl border border-border bg-cream px-4 py-3 text-mocha placeholder-mocha/50 focus:border-caramel focus:outline-none"
                rows={3}
              />
            </div>

            {/* Quantity Selector */}
            <div className="mb-8 flex items-center gap-4">
              <h3 className="font-heading text-lg font-semibold text-espresso">Quantity</h3>
              <div className="flex items-center gap-3 rounded-full border border-border bg-foam px-2 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="rounded-full p-2 text-espresso hover:bg-cream"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-semibold text-espresso">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="rounded-full p-2 text-espresso hover:bg-cream"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to Order Button */}
            <button
              onClick={() => navigate({ to: "/cart" })}
              className="w-full rounded-full bg-espresso px-8 py-5 text-lg font-semibold text-cream transition-all hover:bg-mocha hover:shadow-xl"
            >
              Add to Order — ₹{totalPrice.toLocaleString("en-IN")}
            </button>

            {/* Continue Shopping */}
            <button
              onClick={() => navigate({ to: "/menu" })}
              className="mt-4 w-full rounded-full border border-border bg-cream px-8 py-5 text-lg font-semibold text-espresso transition-all hover:border-espresso"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>

      {/* Order Summary Card */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-espresso mb-6">Your Customization</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-foam p-6">
              <p className="text-sm text-mocha/70 mb-2">Size</p>
              <p className="font-semibold text-espresso text-lg">{size}</p>
            </div>
            <div className="rounded-xl bg-foam p-6">
              <p className="text-sm text-mocha/70 mb-2">Milk Type</p>
              <p className="font-semibold text-espresso text-lg">{milk}</p>
            </div>
            <div className="rounded-xl bg-foam p-6">
              <p className="text-sm text-mocha/70 mb-2">Sugar Level</p>
              <p className="font-semibold text-espresso text-lg">{sugar}</p>
            </div>
            {espresso && (
              <div className="rounded-xl bg-foam p-6">
                <p className="text-sm text-mocha/70 mb-2">Extra Shot</p>
                <p className="font-semibold text-espresso text-lg">✓ Added</p>
              </div>
            )}
            {toppings.length > 0 && (
              <div className="rounded-xl bg-foam p-6 sm:col-span-2 lg:col-span-1">
                <p className="text-sm text-mocha/70 mb-2">Toppings</p>
                <p className="font-semibold text-espresso text-lg">{toppings.length} selected</p>
              </div>
            )}
            {instructions && (
              <div className="rounded-xl bg-foam p-6 sm:col-span-2 lg:col-span-1">
                <p className="text-sm text-mocha/70 mb-2">Instructions</p>
                <p className="font-semibold text-espresso text-sm truncate">{instructions}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
