import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star, Coffee, Leaf, Award } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { menu, features, testimonials, stats } from "../lib/coffee-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Refresh Coffee — Refresh Your Day, One Cup at a Time" },
      {
        name: "description",
        content:
          "Ethically sourced, expertly roasted specialty coffee. Freshly brewed in-house and delivered to your door.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = menu.filter((m) => m.tag === "Popular").slice(0, 3);

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-96 w-96 animate-float-slow rounded-full bg-caramel/15 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 animate-float-slow rounded-full bg-latte/20 blur-3xl animation-delay-2s" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-mocha">
              <Leaf className="h-3.5 w-3.5 text-caramel" /> Small-batch · Freshly roasted
            </span>
            <h1 className="mt-6 font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-espresso md:text-6xl lg:text-7xl">
              Refresh your day,
              <span className="block italic text-caramel">one cup at a time.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mocha/80">
              Ethically sourced beans, roasted in-house and brewed by hand. Discover coffee made with
              care — from the farm to your favorite mug.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
              >
                Explore the Menu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-foam px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-cream"
              >
                Our Story
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
                ].map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="Happy customer"
                    className="h-10 w-10 rounded-full border-2 border-foam object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-caramel">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-mocha/70">Loved by 4,000+ regulars</p>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative animate-slide-up">
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-espresso/20">
              <img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&h=1000&fit=crop"
                alt="A freshly poured cup of coffee"
                className="h-[420px] w-full object-cover md:h-[520px]"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-foam p-4 shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream">
                <Coffee className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-lg font-semibold text-espresso">Fresh daily</p>
                <p className="text-xs text-mocha/70">Roasted this week</p>
              </div>
            </div>
            <div className="absolute -right-4 top-8 hidden items-center gap-3 rounded-2xl bg-espresso p-4 text-cream shadow-xl sm:flex">
              <Award className="h-6 w-6 text-caramel" />
              <div>
                <p className="font-heading text-lg font-semibold">Award-winning</p>
                <p className="text-xs text-cream/70">Best roast 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-border bg-espresso">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-4xl font-semibold text-caramel">{s.value}</div>
              <p className="mt-1 text-sm text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Why Refresh</p>
          <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
            Coffee worth slowing down for
          </h2>
          <p className="mt-4 text-lg text-mocha/70">
            Every step, from sourcing to your cup, is done with intention and care.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-foam p-7 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/5"
            >
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-espresso">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mocha/70">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured menu */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-caramel">
                Customer favorites
              </p>
              <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
                Made fresh, served with a smile
              </h2>
            </div>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-caramel"
            >
              View full menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featured.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-semibold text-espresso">{item.name}</h3>
                    <span className="font-heading text-lg font-semibold text-caramel">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-mocha/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story strip */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&h=700&fit=crop"
              alt="Our roastery"
              className="h-[440px] w-full rounded-[2rem] object-cover shadow-xl shadow-espresso/10"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Our story</p>
            <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
              From a single roaster to your daily ritual
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-mocha/80">
              Refresh Coffee began in 2013 with one small roaster and a simple belief: great coffee
              should be honest — good for the people who grow it, and unforgettable for the people who
              drink it.
            </p>
            <p className="mt-4 leading-relaxed text-mocha/70">
              Today we work directly with 25+ farming partners across the globe, roast every batch by
              hand, and pour each cup like it matters. Because it does.
            </p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-mocha"
            >
              Read our story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Kind words</p>
            <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
              What our regulars say
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-foam p-8">
                <div className="flex text-caramel">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 leading-relaxed text-mocha/80">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-heading text-lg font-semibold text-espresso">{t.name}</p>
                  <p className="text-sm text-mocha/60">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-caramel/20 blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-latte/10 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-heading text-4xl font-semibold text-cream md:text-5xl">
              Get 15% off your first order
            </h2>
            <p className="mt-4 text-lg text-cream/70">
              Join the Refresh club for fresh-roast drops, brewing tips, and members-only offers.
            </p>
            <form
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-cream/20 bg-foam/10 px-6 py-3.5 text-cream placeholder:text-cream/50 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/40"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-full bg-caramel px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-latte"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-xs text-cream/50">No spam — just good coffee. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
