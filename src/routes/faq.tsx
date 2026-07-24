import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { faqs } from "../lib/coffee-data";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Refresh Coffee" },
      { name: "description", content: "Answers to common questions about our coffee, shipping, subscriptions, and more." },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Help Center</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Everything you need to know about our coffee, shipping, and subscriptions.
          </p>
        </div>
      </section>

      {/* Accordion */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-border bg-foam"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-lg font-semibold text-espresso">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-caramel transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="leading-relaxed text-mocha/70">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still need help */}
        <div className="mt-12 rounded-[2rem] bg-espresso px-8 py-12 text-center">
          <h2 className="font-heading text-3xl font-semibold text-cream">Still have questions?</h2>
          <p className="mx-auto mt-3 max-w-md text-cream/70">
            Our team is happy to help with anything — orders, brewing, or bean recommendations.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex rounded-full bg-caramel px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-latte"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
