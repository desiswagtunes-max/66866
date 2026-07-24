import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit Us — Refresh Coffee" },
      { name: "description", content: "Find us, call us, or send a message. We'd love to pour you a cup." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  const details = [
    { icon: MapPin, label: "Find us", value: "84 Maple Street, Portland, OR 97205" },
    { icon: Phone, label: "Call us", value: "+1 (503) 555-BREW" },
    { icon: Mail, label: "Email us", value: "hello@refreshcoffee.com" },
    { icon: Clock, label: "Hours", value: "Mon–Fri 6:30a–8p · Sat–Sun 7:30a–9p" },
  ];

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Visit Us</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Come say hello
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Whether you have a question, a wholesale inquiry, or just want to chat about beans — we're
            all ears.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Details */}
          <div>
            <h2 className="font-heading text-3xl font-semibold text-espresso">Get in touch</h2>
            <p className="mt-3 text-mocha/70">
              Drop by the café or reach out any way you like. We usually reply within a day.
            </p>

            <div className="mt-8 space-y-5">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-4 rounded-2xl border border-border bg-foam p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-espresso text-cream">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-caramel">{d.label}</p>
                    <p className="mt-0.5 text-mocha">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&h=500&fit=crop"
                alt="Inside the Refresh Coffee café"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[2rem] border border-border bg-foam p-8 shadow-sm">
            {sent ? (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-caramel/15 text-caramel">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-semibold text-espresso">Thanks!</h3>
                <p className="mt-2 max-w-xs text-mocha/70">
                  Your message is on its way. We'll be in touch soon — coffee's on us next time.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-espresso hover:bg-cream"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <h2 className="font-heading text-3xl font-semibold text-espresso">Send a message</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-mocha">Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-mocha">Email</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@email.com"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Subject</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-mocha">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us what's on your mind..."
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-espresso placeholder:text-mocha/40 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/30"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
                >
                  Send message
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
