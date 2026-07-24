import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Order — Refresh Coffee" },
      { name: "description", content: "Review your coffee order and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>([
    { id: "c1", name: "Classic Espresso", price: 290, quantity: 1 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const total = subtotal + tax;

  const updateQuantity = (id: string, delta: number) => {
    setItems(
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-caramel hover:text-espresso mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to menu
          </Link>
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-8 w-8 text-espresso" />
            <h1 className="font-heading text-4xl font-semibold text-espresso">Your Order</h1>
          </div>
        </div>
      </section>

      {items.length === 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-foam p-12">
            <ShoppingBag className="mx-auto h-16 w-16 text-mocha/20 mb-4" />
            <h2 className="font-heading text-2xl font-semibold text-espresso">Your cart is empty</h2>
            <p className="mt-2 text-mocha/70">Add some delicious coffee to get started!</p>
            <Link
              to="/menu"
              className="mt-6 inline-flex rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Continue shopping
            </Link>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Order items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-border bg-foam p-6 flex items-center justify-between"
                >
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-semibold text-espresso">{item.name}</h3>
                    <p className="mt-1 text-mocha/70">₹{item.price.toLocaleString('en-IN')} each</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 bg-cream rounded-full p-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-mocha/10 rounded transition-colors"
                      >
                        <Minus className="h-4 w-4 text-mocha" />
                      </button>
                      <span className="w-6 text-center font-semibold text-espresso">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-mocha/10 rounded transition-colors"
                      >
                        <Plus className="h-4 w-4 text-mocha" />
                      </button>
                    </div>
                    <div className="w-24 text-right">
                      <p className="font-heading text-lg font-semibold text-espresso">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-border bg-foam p-8">
                <h2 className="font-heading text-2xl font-semibold text-espresso mb-6">
                  Order Summary
                </h2>
                <div className="space-y-3 pb-6 border-b border-border">
                  <div className="flex justify-between text-mocha/70">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-mocha/70">
                    <span>Tax (5%)</span>
                    <span>₹{tax.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="mt-6 flex justify-between">
                  <span className="font-heading text-xl font-semibold text-espresso">Total</span>
                  <span className="font-heading text-2xl font-semibold text-caramel">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => navigate({ to: "/checkout" })}
                  className="mt-8 w-full rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
                >
                  Proceed to Checkout
                </button>
                <Link
                  to="/menu"
                  className="mt-3 block w-full rounded-full border border-border bg-foam px-6 py-3.5 text-center text-sm font-semibold text-espresso transition-colors hover:bg-cream"
                >
                  Add more items
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <CoffeeFooter />
    </div>
  );
}
