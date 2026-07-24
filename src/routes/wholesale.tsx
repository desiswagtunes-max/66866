import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, GraduationCap, Wrench, Package, CheckCircle2, Send } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/wholesale")({
  head: () => ({
    meta: [
      { title: "Wholesale — Refresh Coffee" },
      {
        name: "description",
        content: "Wholesale coffee for cafés, restaurants, and offices. Great pricing, barista training, and equipment support.",
      },
    ],
  }),
  component: WholesalePage,
});

const perks = [
  { icon: Package, title: "Wholesale pricing", text: "Competitive rates that scale with your volume, billed simply." },
  { icon: GraduationCap, title: "Barista training", text: "Hands-on training for your team, on your machines, at no extra cost." },
  { icon: Wrench, title: "Equipment support", text: "Help sourcing, installing, and maintaining espresso equipment." },
  { icon: Building2, title: "Dedicated rep", text: "A real person who knows your account and answers fast." },
];

const steps = [
  { n: "1", title: "Tell us about you", text: "Share your business, volume, and what you're looking for." },
  { n: "2", title: "Taste & plan", text: "We'll send samples and build a menu that fits your space." },
  { n: "3", title: "Launch & grow", text: "We handle onboarding, training, and reliable weekly delivery." },
];

function WholesalePage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Wholesale</p>
            <h1 className="mt-3 font-heading text-5xl font-semibold leading-tight text-espresso md:text-6xl">
              Serve coffee worth talking about
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-mocha/80">
              From neighborhood cafés to busy offices, we help partners across the region pour better
              coffee — with the beans, training, and support to back it up.
            </p>
            <a
              href="#apply"
              className="mt-8 inline-flex rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Become a partner
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&h=600&fit=crop"
            alt="Wholesale coffee roasting"
            className="h-[360px] w-full rounded-[2rem] object-cover shadow-xl shadow-espresso/10 md:h-[420px]"
          />
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-4xl font-semibold text-espresso md:text-5xl">
            Everything you need to pour great coffee
          </h2>
          <p className="mt-4 text-lg text-mocha/70">More than beans — a partnership built to help you grow.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-foam p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-cream">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-espresso">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mocha/70">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel">How it works</p>
            <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
              Getting started is simple
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-foam p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-espresso font-heading text-xl font-semibold text-cream">
                  {s.n}
                </span>
                <h3 className="mt-5 font-heading text-2xl font-semibold text-espresso">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-mocha/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply form */}
      <section id="apply" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-border bg-foam p-8 shadow-sm md:p-10">
          {sent ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-caramel/15 text-caramel">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-espresso">Application received!</h3>
              <p className="mt-2 max-w-sm text-mocha/70">
                Thanks for your interest in partnering with Refresh Coffee. Our wholesale team will be in
                touch within two business days.
              </p>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="text-center">
                <h2 className="font-heading text-3xl font-semibold text-espresso">Become a partner</h2>
                <p className="mt-2 text-mocha/70">Tell us a bit about your business and we'll take it from there.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Business name</label>
                  <input
                    required
                    type="text"
                    placeholder="Your café or company"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Your name</label>
                  <input
                    required
                    type="text"
                    placeholder="Full name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="you@business.com"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Business type</label>
                  <select
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                    defaultValue="Café"
                  >
                    <option>Café</option>
                    <option>Restaurant</option>
                    <option>Office</option>
                    <option>Grocery / Retail</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-mocha">Tell us what you need</label>
                <textarea
                  rows={4}
                  placeholder="Estimated volume, timeline, equipment needs..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
              >
                Submit application
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
