import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology — FORGE AI" },
      { name: "description", content: "Learn about FORGE AI'\''s coaching methodology." },
    ],
  }),
  component: MethodologyPage,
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

function MethodologyPage() {
  const phases = [
    {
      number: 1,
      title: "Architect Phase",
      description: "Define your goal and create a personalized 12-week roadmap with weekly milestones and daily tasks.",
      tasks: ["Set clear goal", "Assess current skills", "Design learning path", "Create milestone schedule"]
    },
    {
      number: 2,
      title: "Build Phase",
      description: "Work through daily tasks and real projects while the Tutor guides you when stuck and the Nudger keeps you motivated.",
      tasks: ["Complete daily tasks", "Build real projects", "Ask for help when stuck", "Celebrate wins"]
    },
    {
      number: 3,
      title: "Analyze Phase",
      description: "Track progress weekly, identify gaps, and measure skill acquisition across all dimensions.",
      tasks: ["Review weekly metrics", "Identify weak areas", "Measure growth", "Plan adjustments"]
    },
    {
      number: 4,
      title: "Adapt Phase",
      description: "The Strategist adjusts your roadmap based on progress, ensuring you stay on track to your goal.",
      tasks: ["Adjust pace", "Reprioritize tasks", "Update roadmap", "Set new milestones"]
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
            <a href="/methodology" className="text-sm font-semibold text-indigo-600">Methodology</a>
            <a href="/features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
          </div>
        </div>
      </nav>
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-center text-slate-900 italic mb-6">
            The FORGE Methodology
          </h1>
          <p className="text-xl text-slate-600 text-center mb-16">
            A proven 4-phase coaching system designed to take you from learning to shipping.
          </p>

          <div className="space-y-12">
            {phases.map((phase) => (
              <div key={phase.number} className="bg-white rounded-lg p-8 border border-slate-200">
                <div className="flex items-start gap-6">
                  <div className="h-12 w-12 rounded-full bg-indigo-600 text-white font-heading font-semibold flex items-center justify-center flex-shrink-0">
                    {phase.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-semibold text-slate-900 mb-2">{phase.title}</h3>
                    <p className="text-slate-600 mb-6">{phase.description}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {phase.tasks.map((task, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-lg p-8 text-white">
            <h2 className="font-heading text-2xl font-semibold mb-4">Why This Works</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Real coaching, not just algorithms. Personalized to your pace and learning style.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Accountability built in. Weekly reviews keep you on track and motivated.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Adaptive by design. Your roadmap adjusts to your real progress, not a fixed schedule.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Results-focused. Measure success by shipped projects and real skills, not hours watched.</span>
              </li>
            </ul>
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
