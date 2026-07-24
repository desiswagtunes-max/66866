import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Flame, HandHeart, Globe } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { stats } from "../lib/coffee-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Refresh Coffee" },
      {
        name: "description",
        content: "The story behind Refresh Coffee — ethically sourced, small-batch roasted, and brewed with care since 2013.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Leaf,
    title: "Sustainability first",
    text: "Compostable cups, carbon-neutral shipping, and partnerships that protect the land our coffee grows on.",
  },
  {
    icon: HandHeart,
    title: "People over profit",
    text: "We pay above fair-trade prices and reinvest in the communities that make our coffee possible.",
  },
  {
    icon: Flame,
    title: "Craft, always",
    text: "Every batch is roasted by hand and tasted before it ever reaches your cup.",
  },
  {
    icon: Globe,
    title: "Direct trade",
    text: "We know our farmers by name and visit the origins we source from every single year.",
  },
];

const timeline = [
  { year: "2013", title: "The first roast", text: "We started with one secondhand roaster in a garage in Portland." },
  { year: "2016", title: "Our first café", text: "We opened the doors to our Maple Street flagship — still our home today." },
  { year: "2019", title: "Direct trade begins", text: "We flew to Ethiopia and Colombia to meet the farmers behind our favorite beans." },
  { year: "2024", title: "Best roast award", text: "Recognized nationally, but still roasting every batch by hand." },
];

function AboutPage() {
  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Our Story</p>
            <h1 className="mt-3 font-heading text-5xl font-semibold leading-tight text-espresso md:text-6xl">
              Good coffee, done honestly
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-mocha/80">
              Refresh Coffee is a small team of roasters, baristas, and coffee obsessives who believe
              your daily cup should be something to look forward to — and something you can feel good
              about.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=650&fit=crop"
            alt="Roasting coffee"
            className="h-[380px] w-full rounded-[2rem] object-cover shadow-xl shadow-espresso/10 md:h-[440px]"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-espresso">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-heading text-4xl font-semibold text-caramel">{s.value}</div>
              <p className="mt-1 text-sm text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Our mission</p>
        <h2 className="mt-3 font-heading text-4xl font-semibold leading-tight text-espresso md:text-5xl">
          To make every cup better — for the drinker, the grower, and the planet.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-mocha/70">
          We think coffee is at its best when nothing is hidden: where it comes from, who grew it, how
          it was roasted. That transparency guides every decision we make, from the farms we partner
          with to the compostable cup in your hand.
        </p>
      </section>

      {/* Values */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-4xl font-semibold text-espresso md:text-5xl">
              What we stand for
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-foam p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-cream">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-espresso">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mocha/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Our journey</p>
          <h2 className="mt-3 font-heading text-4xl font-semibold text-espresso md:text-5xl">
            A decade in the making
          </h2>
        </div>
        <div className="mt-14 space-y-10">
          {timeline.map((t, i) => (
            <div key={t.year} className="flex gap-6">
              <div className="flex flex-col items-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-espresso font-heading text-sm font-semibold text-cream">
                  {t.year}
                </span>
                {i < timeline.length - 1 && <span className="mt-2 w-px flex-1 bg-border" />}
              </div>
              <div className="pb-2 pt-3">
                <h3 className="font-heading text-2xl font-semibold text-espresso">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-mocha/70">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-espresso px-8 py-14 text-center md:flex-row md:text-left">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-cream md:text-4xl">
              Come taste the difference
            </h2>
            <p className="mt-3 text-cream/70">Stop by the café or browse our fresh-roasted beans online.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-caramel px-7 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-latte"
            >
              See the menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              Visit us
            </Link>
          </div>
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
