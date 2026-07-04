import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — FORGE AI" },
      { name: "description", content: "Simple, transparent pricing for FORGE AI coaching." },
    ],
  }),
  component: PricingPage,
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

function PricingPage() {
  return (
    <div className="bg-slate-50 relative">
      <AnimatedBackground />
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/#pricing" className="text-sm font-semibold text-indigo-600">Pricing</a>
            <a href="/features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
          </div>
        </div>
      </nav>
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-center text-slate-900 italic mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-slate-600 text-center mb-16 max-w-2xl mx-auto">
            Choose the plan that fits your goals.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-slate-200">
              <h3 className="font-heading text-2xl font-semibold text-slate-900 mb-2">For Individuals</h3>
              <p className="text-slate-600 mb-6 text-sm">Perfect for students and career changers</p>
              <div className="mb-8">
                <span className="font-heading text-5xl font-semibold text-slate-900">?499</span>
                <span className="text-slate-600 ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["5 personalized roadmaps", "Unlimited agent coaching", "Weekly progress reviews", "Community access"].map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
                Start Coaching
              </button>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700">
              <h3 className="font-heading text-2xl font-semibold text-white mb-2">For Institutions</h3>
              <p className="text-slate-300 mb-6 text-sm">Scale coaching across your students</p>
              <div className="mb-8">
                <span className="font-heading text-3xl font-semibold text-white">Custom Pricing</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["Unlimited students", "Custom configuration", "Analytics dashboard", "Dedicated support"].map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full px-6 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors font-medium">
                Contact Sales
              </button>
            </div>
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
