import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { CoffeeNav } from "../components/CoffeeNav";
import { CoffeeFooter } from "../components/CoffeeFooter";
import { journalPosts } from "../lib/coffee-data";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Refresh Coffee" },
      {
        name: "description",
        content: "Brewing guides, origin stories, and coffee know-how from the Refresh Coffee team.",
      },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  const [featured, ...rest] = journalPosts;

  return (
    <div className="bg-background">
      <CoffeeNav />

      {/* Header */}
      <section className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">The Journal</p>
          <h1 className="mt-3 font-heading text-5xl font-semibold text-espresso md:text-6xl">
            Stories, guides & good coffee talk
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mocha/70">
            Brewing tips, origin trips, and everything we've learned in a decade of roasting.
          </p>
        </div>
      </section>

      {/* Featured post */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <article className="group grid overflow-hidden rounded-[2rem] border border-border bg-foam shadow-sm transition-all hover:shadow-xl hover:shadow-espresso/10 md:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-10">
            <div className="flex items-center gap-3 text-sm">
              <span className="rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                {featured.category}
              </span>
              <span className="text-mocha/60">{featured.date}</span>
            </div>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-espresso md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 leading-relaxed text-mocha/70">{featured.excerpt}</p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="#"
                className="group/link inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-caramel"
              >
                Read article
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
              </a>
              <span className="flex items-center gap-1.5 text-sm text-mocha/60">
                <Clock className="h-4 w-4" /> {featured.readTime}
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-foam shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-espresso/10"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold uppercase tracking-wide text-caramel">
                    {post.category}
                  </span>
                  <span className="text-mocha/50">{post.date}</span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-espresso">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mocha/70">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between">
                  <a
                    href="#"
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-caramel"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </a>
                  <span className="flex items-center gap-1.5 text-xs text-mocha/50">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CoffeeFooter />
    </div>
  );
}
