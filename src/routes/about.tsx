import { createFileRoute } from "@tanstack/react-router";
import { Users, Target, Heart, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About FORGE AI — Our Mission" },
      { name: "description", content: "Learn about FORGE AI'\''s mission to help students escape tutorial hell and build real careers." },
    ],
  }),
  component: AboutPage,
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

function AboutPage() {
  return (
    <div className="bg-slate-50 relative">
      <AnimatedBackground />
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/about" className="text-sm font-semibold text-indigo-600">About</a>
            <a href="/features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
            <a href="/#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
          </div>
        </div>
      </nav>
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-slate-900 italic mb-6">
            We'\''re ending tutorial hell.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            FORGE AI is on a mission to help students escape endless tutorials and build real careers through personalized AI coaching.
          </p>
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
