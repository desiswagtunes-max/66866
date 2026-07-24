import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Truck, Coffee, CheckCircle } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Refresh Coffee" },
      { name: "description", content: "Learn how Refresh Coffee delivers fresh-roasted beans to your door" },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: Coffee,
      number: "01",
      title: "Select & Order",
      description: "Browse our menu of freshly roasted single origins and blends. Customize your order exactly how you like it — choose your size, milk preference, and extras. Add to cart and proceed to checkout.",
      details: [
        "Choose from 12+ menu items or shop whole beans",
        "Customize size, milk, sugar, and toppings",
        "View real-time pricing in Indian Rupees",
        "Bundle options available for best value",
      ],
    },
    {
      icon: CheckCircle,
      number: "02",
      title: "Confirm & Pay",
      description: "Review your order in the cart. Our secure checkout process makes payment simple and safe. You'll receive an order confirmation email with your order number and estimated delivery date.",
      details: [
        "Transparent pricing with 5% tax included",
        "Free shipping on orders over ₹35",
        "Multiple secure payment options",
        "Instant email confirmation",
      ],
    },
    {
      icon: Clock,
      number: "03",
      title: "Fresh Roast",
      description: "Your coffee is roasted fresh to order in our small-batch roastery. We roast only what you need, ensuring peak freshness. Your beans are packaged within 2 hours of roasting.",
      details: [
        "Hand-roasted in small batches",
        "Roasted specifically for your order",
        "Packaged within 2 hours",
        "Roast date stamped on every bag",
      ],
    },
    {
      icon: Truck,
      number: "04",
      title: "Ship & Track",
      description: "Your order ships within 48 hours via carbon-neutral delivery. We'll send tracking information to your email so you can monitor your package every step of the way.",
      details: [
        "Ships within 48 hours of roasting",
        "Carbon-neutral 2-4 day delivery",
        "Real-time tracking available",
        "Packaging protects freshness",
      ],
    },
  ];

  const faqs = [
    {
      q: "How long does shipping take?",
      a: "Standard shipping takes 2-4 business days within India. Orders ship within 48 hours of roasting, ensuring your coffee arrives at peak freshness.",
    },
    {
      q: "Is shipping free?",
      a: "Yes! Free shipping on all orders over ₹35. We also offer carbon-neutral delivery options.",
    },
    {
      q: "How do I know when my order arrives?",
      a: "You'll receive tracking information via email immediately after your order ships. You can track your package in real-time on our site.",
    },
    {
      q: "What if I'm not satisfied?",
      a: "We're confident you'll love your coffee. If not, contact us within 14 days for a full refund or replacement. No questions asked.",
    },
    {
      q: "How fresh is the coffee?",
      a: "Our beans are roasted fresh to order and ship within 48 hours. They arrive at their peak flavor window of 2-4 weeks after roasting.",
    },
    {
      q: "Can I customize my order?",
      a: "Absolutely! Customize size, milk choice, sweetness level, syrups, and more. You're in control of how your coffee tastes.",
    },
  ];

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Hero */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Process</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            How It Works
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            From bean to cup in four simple steps. Fresh-roasted coffee delivered to your door in just days.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {steps.map((step, idx) => (
            <div key={idx} className="grid gap-12 lg:grid-cols-2 items-center">
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-caramel/20">
                      <step.icon className="h-10 w-10 text-caramel" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-widest text-caramel mb-2">
                      Step {step.number}
                    </p>
                    <h2 className="font-heading text-3xl font-semibold text-espresso mb-4">
                      {step.title}
                    </h2>
                    <p className="text-lg text-mocha/80 mb-6">{step.description}</p>
                    <ul className="space-y-3">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-caramel flex-shrink-0" />
                          <span className="text-mocha">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-2xl bg-foam p-8 h-80 flex items-center justify-center">
                  <div className="text-center">
                    <step.icon className="mx-auto h-24 w-24 text-caramel/30 mb-4" />
                    <p className="font-heading text-6xl font-semibold text-caramel/40">
                      {step.number}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            <div>
              <p className="font-heading text-4xl font-semibold text-caramel">48h</p>
              <p className="mt-2 text-mocha/70">Bean to Cup</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-semibold text-caramel">₹0</p>
              <p className="mt-2 text-mocha/70">Shipping (over ₹35)</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-semibold text-caramel">2-4d</p>
              <p className="mt-2 text-mocha/70">Delivery Time</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-semibold text-caramel">100%</p>
              <p className="mt-2 text-mocha/70">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold text-espresso mb-12 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl border border-border bg-foam p-6">
              <h3 className="font-heading text-lg font-semibold text-espresso mb-3">
                {faq.q}
              </h3>
              <p className="text-mocha/80">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-espresso mb-4">
            Ready to experience fresh coffee?
          </h2>
          <p className="text-lg text-mocha/70 mb-8">
            Start your order today and taste the difference freshness makes.
          </p>
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="inline-flex rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-all hover:bg-mocha"
          >
            Order Now
          </button>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
