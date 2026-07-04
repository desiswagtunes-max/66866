import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calendar } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — FORGE AI" },
      { name: "description", content: "Tips, insights, and stories about learning, career growth, and shipping projects." },
    ],
  }),
  component: BlogPage,
});

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2s"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4s"></div>
    </div>
  );
}

function BlogPage() {
  const articles = [
    {
      title: "How to Escape Tutorial Hell in 12 Weeks",
      excerpt: "The 5-step framework that helped 1000+ students go from endless tutorials to shipping real projects.",
      date: "Jun 15, 2026",
      category: "Learning",
      image: "??"
    },
    {
      title: "Why AI Coaching Works Better Than Online Courses",
      excerpt: "Data from our 500+ student cohort shows AI coaching leads to 3x faster skill acquisition.",
      date: "Jun 12, 2026",
      category: "AI",
      image: "??"
    },
    {
      title: "Building Your First AI Project: A Step-by-Step Guide",
      excerpt: "Learn how students are building real AI projects from scratch using the FORGE methodology.",
      date: "Jun 8, 2026",
      category: "Tutorial",
      image: "??"
    },
    {
      title: "The Psychology of Motivation in Learning",
      excerpt: "Why traditional courses fail to keep students motivated and how FORGE AI solves this.",
      date: "Jun 1, 2026",
      category: "Psychology",
      image: "??"
    },
    {
      title: "From 0 to AI Engineer in 3 Months",
      excerpt: "Real story from Priya who went from no coding experience to landing her first AI job.",
      date: "May 28, 2026",
      category: "Success Stories",
      image: "?"
    },
    {
      title: "Debugging Like a Pro: Tips From Our Tutor Agent",
      excerpt: "Advanced debugging techniques that save hours of frustration when building real projects.",
      date: "May 20, 2026",
      category: "Tutorial",
      image: "??"
    }
  ];

  return (
    <div className="bg-slate-50 relative">
      <AnimatedBackground />
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/blog" className="text-sm font-semibold text-indigo-600">Blog</a>
            <a href="/features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
          </div>
        </div>
      </nav>
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-slate-900 italic mb-6">
            The FORGE Blog
          </h1>
          <p className="text-xl text-slate-600 mb-16">
            Tips, insights, and stories about learning, career growth, and shipping projects.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <article key={idx} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-gradient-to-br from-indigo-100 to-cyan-100 flex items-center justify-center text-5xl">
                  {article.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {article.date}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-slate-900 mb-3">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {article.excerpt}
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium">
                    Read More <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 FORGE.AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
