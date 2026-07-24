import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Refresh Coffee" },
      { name: "description", content: "Complete your Refresh Coffee order" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Success State */}
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-caramel/20">
            <Check className="h-8 w-8 text-caramel" />
          </div>
        </div>

        <h1 className="font-heading text-4xl font-semibold text-espresso mb-4">
          Thanks for your order!
        </h1>

        <p className="text-lg text-mocha/70 mb-8">
          Your fresh-roasted coffee is on its way. We'll be in touch soon — coffee's on us next time.
        </p>

        <div className="rounded-2xl bg-foam p-8 mb-8">
          <div className="mb-6 border-b border-border pb-6">
            <p className="text-sm text-mocha/70 mb-2">Order Number</p>
            <p className="font-heading text-2xl font-semibold text-espresso">
              #RC-{Math.floor(Math.random() * 100000)}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-caramel mb-1">Subtotal</p>
              <p className="font-heading text-xl text-espresso">₹1,425</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-caramel mb-1">Shipping</p>
              <p className="font-heading text-xl text-espresso">Free</p>
            </div>
            <div className="rounded-lg bg-cream p-3">
              <p className="text-sm font-semibold text-caramel mb-1">Total</p>
              <p className="font-heading text-2xl text-espresso">₹1,500</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-cream p-6 mb-8">
          <h3 className="font-heading text-lg font-semibold text-espresso mb-4">
            Estimated Delivery
          </h3>
          <p className="text-mocha mb-4">Friday, July 26, 2026</p>
          <p className="text-sm text-mocha/70">
            Fresh-roasted beans ship within 48 hours. Tracking info coming to your email.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="w-full rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha inline-flex items-center justify-center gap-2"
          >
            Order More Coffee
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => navigate({ to: "/" })}
            className="w-full rounded-full border border-espresso bg-cream px-8 py-4 text-lg font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream"
          >
            Back to Home
          </button>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
