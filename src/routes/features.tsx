import { createFileRoute } from "@tanstack/react-router";
import { Brain, Target, TrendingUp, Zap, MessageSquare, BarChart3, Clock, Users, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — FORGE AI Career Coach" },
      { name: "description", content: "Explore the powerful features that make FORGE AI your personal career coach." },
    ],
  }),
  component: FeaturesPage,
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

function FeaturesPage() {
  const coreFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Personalization",
      description: "Each roadmap is uniquely tailored to your goals, learning style, and timeline. No cookie-cutter paths.",
    },
    {
      icon: Target,
      title: "Goal-to-Roadmap in Seconds",
      description: "Describe your career goal and get a detailed 12-week learning plan with daily tasks and milestones.",
    },
    {
      icon: MessageSquare,
      title: "5-Agent Coaching Squad",
      description: "Architect, Tutor, Nudger, Analyst, and Strategist work together to guide, teach, motivate, track, and adapt.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Progress Tracking",
      description: "See exactly how far you've come with weekly milestones, task completion rates, and skill acquisition metrics.",
    },
    {
      icon: Zap,
      title: "Adaptive Learning Paths",
      description: "The Strategist adjusts your roadmap weekly based on your actual progress and feedback.",
    },
    {
      icon: BarChart3,
      title: "Deep Analytics Dashboard",
      description: "Track learning velocity, skill gaps, project completion, and time-to-competency with detailed insights.",
    },
    {
      icon: Clock,
      title: "Weekly Check-ins & Nudges",
      description: "Stay accountable with structured review sessions and the Nudger keeping you motivated.",
    },
    {
      icon: Users,
      title: "Community & Peer Learning",
      description: "Connect with other learners, share projects, and learn from peers on the same journey.",
    },
  ];

  const agentFeatures = [
    {
      name: "🏗️ Architect",
      description: "Designs your personalized learning path based on your goal, available time, and current skills.",
      tasks: ["Build your initial roadmap", "Set realistic milestones", "Define weekly themes"],
    },
    {
      name: "📚 Tutor",
      description: "Explains difficult concepts, breaks down complex topics, and provides coding examples when you're stuck.",
      tasks: ["Explain core concepts", "Provide code examples", "Answer technical questions"],
    },
    {
      name: "💪 Nudger",
      description: "Keeps you accountable, celebrates wins, and pushes you to ship real projects instead of just learning.",
      tasks: ["Send weekly motivation", "Challenge you to ship", "Celebrate milestones"],
    },
    {
      name: "📊 Analyst",
      description: "Tracks your progress across all dimensions: skills learned, projects built, time invested, and growth rate.",
      tasks: ["Track skill acquisition", "Measure progress", "Identify weak areas"],
    },
    {
      name: "🎯 Strategist",
      description: "Reviews your weekly progress and adjusts your roadmap to keep you on track toward your goal.",
      tasks: ["Review weekly progress", "Adjust roadmap", "Re-prioritize tasks"],
    },
  ];

  const benefits = [
    "Escape tutorial hell with real project-based learning",
    "Get coached by AI agents designed for career growth",
    "Stay motivated with accountability and celebrations",
    "Measure progress beyond just watching tutorials",
    "Adapt your learning path based on real outcomes",
    "Build a portfolio of real, shipped projects",
    "Get personalized guidance tailored to your pace",
    "Join a community of ambitious learners",
  ];

  return (
    <div className="bg-slate-50 relative">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="/#methodology" className="text-sm text-slate-600 hover:text-slate-900">Methodology</a>
            <a href="/#agents" className="text-sm text-slate-600 hover:text-slate-900">Agents</a>
            <a href="/#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
            <a href="/features" className="text-sm font-semibold text-indigo-600">Features</a>
            <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm">
              Start Coaching
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-slate-900 italic mb-6">
            Everything you need to go from learning to shipping.
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            FORGE AI comes loaded with features designed to get you unstuck, keep you accountable, and help you ship real projects.
          </p>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl font-medium text-center mb-16 text-slate-900">Core Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow">
                <feature.icon className="h-8 w-8 text-indigo-600 mb-4" />
                <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Agent Squad Deep Dive */}
      <section className="py-20 px-4 bg-slate-900 text-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl font-medium text-center mb-4 text-white">Your Coaching Squad in Detail</h2>
          <p className="text-center text-slate-300 mb-16 text-lg">
            Meet the 5 specialized agents that coach you to mastery.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {agentFeatures.map((agent, idx) => (
              <div key={idx} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="font-heading text-lg font-semibold text-white mb-3">{agent.name}</h3>
                <p className="text-sm text-slate-300 mb-4">{agent.description}</p>
                <div className="space-y-2">
                  {agent.tasks.map((task, tidx) => (
                    <div key={tidx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-400">{task}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl font-medium text-center mb-16 text-slate-900">Why FORGE Works</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <Sparkles className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <p className="text-slate-700 font-body">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-indigo-600 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-6">
            Ready to experience the full power of FORGE?
          </h2>
          <button className="px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors font-semibold flex items-center gap-2 mx-auto text-lg">
            Start Your Journey
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="font-heading text-xl font-semibold text-white mb-4">
                FORGE<span className="text-cyan-400">.AI</span>
              </div>
              <p className="text-sm">AI Career Coach for Students</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="/#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2026 FORGE.AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
