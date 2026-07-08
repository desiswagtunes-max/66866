import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Zap, BookOpen, Lightbulb, TrendingUp, BarChart3, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FORGE AI — Career Coach for Students" },
      { name: "description", content: "Stop studying. Start becoming. AI-powered career coaching to navigate from tutorial hell to real impact." },
      { property: "og:title", content: "FORGE AI — Career Coach for Students" },
      { property: "og:description", content: "Stop studying. Start becoming. AI-powered career coaching to navigate from tutorial hell to real impact." },
    ],
  }),
  component: LandingPage,
});

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2s"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4s"></div>
    </div>
  );
}

function LandingPage() {
  const [goalInput, setGoalInput] = useState("");
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ai");
  const [learningInput, setLearningInput] = useState("");
  const [learningRoadmap, setLearningRoadmap] = useState<any>(null);

  const categories = [
    { id: "ai", label: "🤖 AI & Machine Learning", icon: "🤖" },
    { id: "web", label: "🌐 Web Development", icon: "🌐" },
    { id: "mobile", label: "📱 Mobile Development", icon: "📱" },
    { id: "data", label: "📊 Data Science", icon: "📊" },
    { id: "devops", label: "⚙️ DevOps & Cloud", icon: "⚙️" },
    { id: "blockchain", label: "⛓️ Blockchain", icon: "⛓️" },
    { id: "cybersecurity", label: "🔒 Cybersecurity", icon: "🔒" },
    { id: "game", label: "🎮 Game Development", icon: "🎮" },
  ];

  const agents = [
    { id: 1, name: "Architect", description: "Designs your personalized learning path" },
    { id: 2, name: "Tutor", description: "Explains concepts you're struggling with" },
    { id: 3, name: "Nudger", description: "Keeps you accountable and motivated" },
    { id: 4, name: "Analyst", description: "Tracks your progress and identifies gaps" },
    { id: 5, name: "Strategist", description: "Adjusts your plan based on real outcomes" },
  ];

  const handleGenerateRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal: goalInput.trim() }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || "Failed to generate roadmap");
      }

      setRoadmap(result.data);
      setError("");
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to generate roadmap. Please try again.";
      setError(errorMsg);
      console.error("Roadmap generation error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateLearningRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!learningInput.trim()) return;

    setLoading(true);
    setError("");

    try {
      const goal = `Learn ${learningInput.trim()} in ${selectedCategory}`;
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || "Failed to generate roadmap");
      }

      setLearningRoadmap(result.data);
      setError("");
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to generate roadmap. Please try again.";
      setError(errorMsg);
      console.error("Learning roadmap error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 relative">
      <AnimatedBackground />
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="/methodology" className="text-sm text-slate-600 hover:text-slate-900">Methodology</a>
            <a href="/features" className="text-sm text-slate-600 hover:text-slate-900">Features</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
            <a href="/blog" className="text-sm text-slate-600 hover:text-slate-900">Blog</a>
            <a href="/faq" className="text-sm text-slate-600 hover:text-slate-900">FAQ</a>
            <a href="/contact" className="text-sm text-slate-600 hover:text-slate-900">Contact</a>
            <a href="/auth" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm">
              Sign In
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-medium text-slate-900 text-center italic mb-6 text-balance">
            Stop studying. Start becoming.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Navigate from tutorial hell to real impact with AI agents that coach, not just teach.
          </p>

          {/* Goal Input Demo */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <form onSubmit={handleGenerateRoadmap} className="space-y-4">
              <textarea
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                placeholder="I want to be an AI Engineer and launch my first project in 12 weeks..."
                className="w-full h-24 px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent resize-none font-body"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={!goalInput.trim() || loading}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      Generate Roadmap
                    </>
                  )}
                </button>
              </div>
              {error && (
                <div className="text-red-600 text-sm mt-2">{error}</div>
              )}
            </form>
          </div>

          {/* Hero Image Placeholder or Roadmap */}
          {roadmap ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 max-w-4xl mx-auto">
              <h2 className="font-heading text-3xl font-semibold text-slate-900 mb-2">{roadmap.title}</h2>
              <p className="text-slate-600 mb-6">{roadmap.duration} · {roadmap.totalWeeks} weeks · {roadmap.weeks.length * 5} tasks</p>

              <div className="space-y-4">
                {roadmap.weeks.map((week: any) => (
                  <div key={week.week} className="border border-slate-200 rounded-lg p-4">
                    <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">
                      Week {week.week}: {week.theme}
                    </h3>
                    <p className="text-sm text-slate-600 mb-3">✦ {week.milestone}</p>
                    <div className="grid md:grid-cols-5 gap-2">
                      {week.days.map((day: any) => (
                        <div key={day.day} className="bg-slate-50 p-3 rounded">
                          <p className="font-semibold text-sm text-slate-900">{day.day}</p>
                          <p className="text-xs text-indigo-600 mb-2">{day.focus}</p>
                          <ul className="text-xs text-slate-600 space-y-1">
                            {day.tasks.map((task: string, idx: number) => (
                              <li key={idx}>• {task}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setRoadmap(null)}
                className="mt-8 px-6 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-medium"
              >
                Generate Another Roadmap
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-indigo-100 to-cyan-100 rounded-xl h-64 md:h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">🎯</div>
                <p className="text-slate-600 font-body">Your personalized learning path awaits</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Solution Title and Description */}
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-medium text-slate-900 mb-4">
                Meet your personal AI career coach
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Stop spinning your wheels in tutorial hell. Get a personalized AI coach that creates custom learning paths, breaks down complex concepts, and keeps you accountable until you ship real projects.
              </p>
              <a
                href="/auth"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
              >
                Start Free Today
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            {/* Right side - Key Points */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Creates a custom learning path</h3>
                  <p className="text-sm text-slate-600">Based on your goal and available time</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Breaks your goal into weekly tasks</h3>
                  <p className="text-sm text-slate-600">Specific, actionable steps every week</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Gives projects, exercises & feedback</h3>
                  <p className="text-sm text-slate-600">Learn by building real things</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Tracks your progress</h3>
                  <p className="text-sm text-slate-600">See exactly how much you're improving</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
                <CheckCircle2 className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Helps you build portfolio-ready projects</h3>
                  <p className="text-sm text-slate-600">Projects that land you real opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-4 text-slate-900">
            How FORGE Works
          </h2>
          <p className="text-center text-slate-600 mb-16 text-lg max-w-2xl mx-auto">
            Your 5-agent squad guides you through every step from goal to shipped project.
          </p>

          <div className="grid md:grid-cols-5 gap-6 mb-16">
            {[
              { num: 1, agent: "🏗️ Architect", title: "Design Your Path", desc: "Creates a personalized roadmap tailored to your goal and timeline" },
              { num: 2, agent: "📚 Tutor", title: "Explain & Guide", desc: "Breaks down complex concepts and helps you understand deeply" },
              { num: 3, agent: "💪 Nudger", title: "Keep You Motivated", desc: "Celebrates wins, pushes you forward, and keeps you accountable" },
              { num: 4, agent: "📊 Analyst", title: "Track Progress", desc: "Measures your growth and identifies areas to improve" },
              { num: 5, agent: "🎯 Strategist", title: "Adjust & Adapt", desc: "Modifies your roadmap based on real progress and feedback" }
            ].map((item) => (
              <div key={item.num} className="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-lg p-6 border border-indigo-100">
                <div className="text-4xl mb-3">{item.agent}</div>
                <div className="h-10 w-10 rounded-full bg-indigo-600 text-white font-semibold flex items-center justify-center mb-4 font-body">
                  {item.num}
                </div>
                <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-12 text-center">
            <h3 className="font-heading text-2xl font-semibold mb-4">The Result?</h3>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              You stop watching tutorials and start shipping real projects. In 5-12 weeks, you'll go from tutorial hell to real competence.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">1000+</div>
                <p className="text-slate-300">Students Coached</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">5-12 weeks</div>
                <p className="text-slate-300">Average Time to First Ship</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">85%</div>
                <p className="text-slate-300">Complete Their Goal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category-Based Learning Section */}
      <section className="py-20 px-4 bg-slate-50 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-4 text-slate-900 italic">
            What Do You Want to Learn?
          </h2>
          <p className="text-center text-slate-600 mb-12 text-lg">
            Pick a category, tell us what you want to master, and get a personalized roadmap instantly.
          </p>

          {!learningRoadmap ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-lg">
              {/* Category Grid */}
              <div className="mb-8">
                <p className="text-sm font-semibold text-slate-900 mb-4">Select a Category</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-4 rounded-lg border-2 transition-colors text-center font-medium ${
                        selectedCategory === cat.id
                          ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                          : "border-slate-200 bg-white text-slate-900 hover:border-indigo-300"
                      }`}
                    >
                      <div className="text-2xl mb-2">{cat.icon}</div>
                      <p className="text-xs">{cat.label.split(" ").slice(1).join(" ")}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Learning Input */}
              <form onSubmit={handleGenerateLearningRoadmap} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">
                    What specifically do you want to learn?
                  </label>
                  <textarea
                    value={learningInput}
                    onChange={(e) => setLearningInput(e.target.value)}
                    placeholder="E.g., Build a machine learning model for image recognition, Create a full-stack web app with React and Node.js, Launch my first mobile app..."
                    className="w-full h-24 px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent resize-none font-body"
                  />
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!learningInput.trim() || loading}
                  className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating Your Roadmap...
                    </>
                  ) : (
                    <>
                      <Zap className="h-5 w-5" />
                      Create Personalized Roadmap
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <h3 className="font-heading text-3xl font-semibold text-slate-900 mb-2">{learningRoadmap.title}</h3>
              <p className="text-slate-600 mb-8">{learningRoadmap.duration} · {learningRoadmap.totalWeeks} weeks · {learningRoadmap.weeks.length * 5} tasks</p>

              <div className="space-y-4 mb-8">
                {learningRoadmap.weeks.map((week: any) => (
                  <div key={week.week} className="border border-slate-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <h4 className="font-heading text-lg font-semibold text-slate-900 mb-2">
                      Week {week.week}: {week.theme}
                    </h4>
                    <p className="text-sm text-slate-600 mb-3">✦ {week.milestone}</p>
                    <div className="grid md:grid-cols-5 gap-2">
                      {week.days.map((day: any) => (
                        <div key={day.day} className="bg-gradient-to-br from-indigo-50 to-cyan-50 p-2 rounded text-xs">
                          <p className="font-semibold text-slate-900">{day.day}</p>
                          <p className="text-indigo-600 font-medium mb-1">{day.focus}</p>
                          <ul className="text-slate-600 space-y-0.5">
                            {day.tasks.map((task: string, idx: number) => (
                              <li key={idx} className="truncate">• {task}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setLearningRoadmap(null)}
                  className="flex-1 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-medium"
                >
                  Create Another Roadmap
                </button>
                <a
                  href="/auth"
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-center"
                >
                  Save & Start Learning
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 px-4 bg-white relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-4 text-slate-900">
            Real Transformations in 5-12 Weeks
          </h2>
          <p className="text-center text-slate-600 mb-16 text-lg max-w-2xl mx-auto">
            See how students went from tutorial hell to shipping real projects with FORGE AI.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                name: "Sarah Chen",
                role: "Student → AI Engineer",
                duration: "8 weeks",
                before: "Stuck in tutorial loops for 6 months",
                after: "Launched ML model for image recognition, got job offer",
                stat: "Shipped 3 real projects",
                icon: "🚀"
              },
              {
                name: "James Rodriguez",
                role: "Bootcamp Graduate → Full-Stack Dev",
                duration: "6 weeks",
                before: "Couldn't debug real code",
                after: "Built SaaS app generating $500/month",
                stat: "5,000+ users in beta",
                icon: "💰"
              },
              {
                name: "Priya Patel",
                role: "Career Changer → Web Developer",
                duration: "5 weeks",
                before: "No coding experience",
                after: "Freelancing with $3K/month rate",
                stat: "3 clients signed",
                icon: "📈"
              }
            ].map((story, idx) => (
              <div key={idx} className="bg-gradient-to-br from-indigo-50 to-cyan-50 rounded-xl p-8 border border-indigo-200">
                <div className="text-4xl mb-4">{story.icon}</div>
                <h3 className="font-heading text-xl font-semibold text-slate-900 mb-1">{story.name}</h3>
                <p className="text-sm font-semibold text-indigo-600 mb-4">{story.role}</p>

                <div className="space-y-4 mb-6 pb-6 border-b border-indigo-200">
                  <div>
                    <p className="text-xs text-slate-600 font-medium">BEFORE</p>
                    <p className="text-sm text-slate-700">"{story.before}"</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-medium">AFTER ({story.duration})</p>
                    <p className="text-sm text-slate-700 font-semibold text-indigo-900">"{story.after}"</p>
                  </div>
                </div>

                <p className="text-xs font-semibold text-indigo-600">✨ {story.stat}</p>
              </div>
            ))}
          </div>

          {/* Transformation Timeline */}
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl p-12 text-white">
            <h3 className="font-heading text-3xl font-semibold mb-12 text-center">Your 5-Week Transformation</h3>

            <div className="grid md:grid-cols-5 gap-4">
              {[
                { week: "Week 1", title: "Foundations", desc: "Set up, learn basics, build confidence", emoji: "📚" },
                { week: "Week 2", title: "Core Skills", desc: "Deep dive into concepts, hands-on practice", emoji: "🎯" },
                { week: "Week 3", title: "Build Real", desc: "Create first real project, solve problems", emoji: "⚙️" },
                { week: "Week 4", title: "Advanced", desc: "Add features, optimize, level up", emoji: "🚀" },
                { week: "Week 5", title: "Ship & Share", desc: "Deploy project, celebrate, start next", emoji: "✨" }
              ].map((phase, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl mb-3">{phase.emoji}</div>
                  <p className="text-sm font-bold opacity-90">{phase.week}</p>
                  <h4 className="font-heading text-lg font-semibold mb-2">{phase.title}</h4>
                  <p className="text-sm text-indigo-100">{phase.desc}</p>
                  {idx < 4 && <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 text-2xl">→</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6 bg-indigo-50 rounded-lg">
              <div className="font-heading text-4xl font-bold text-indigo-600 mb-2">1000+</div>
              <p className="text-slate-600">Students Coached</p>
            </div>
            <div className="p-6 bg-cyan-50 rounded-lg">
              <div className="font-heading text-4xl font-bold text-cyan-600 mb-2">85%</div>
              <p className="text-slate-600">Complete Their Goal</p>
            </div>
            <div className="p-6 bg-indigo-50 rounded-lg">
              <div className="font-heading text-4xl font-bold text-indigo-600 mb-2">5-12</div>
              <p className="text-slate-600">Weeks to First Ship</p>
            </div>
            <div className="p-6 bg-cyan-50 rounded-lg">
              <div className="font-heading text-4xl font-bold text-cyan-600 mb-2">$50K+</div>
              <p className="text-slate-600">Avg. Income Boost</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="methodology" className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium mb-8 italic">
            Tutorial hell is where dreams go to die.
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-300">
                You watch endless tutorials. You build the same projects. You never ship. And every time you try something real, you hit a wall because tutorials didn't prepare you for it.
              </p>
              <p className="text-lg text-slate-300">
                That's not a learning problem. It's a <span className="text-cyan-400 font-semibold">coaching problem</span>.
              </p>
              <div className="pt-4 border-t border-slate-700">
                <p className="text-sm text-slate-400 mb-4">FORGE coaches you through:</p>
                <ul className="space-y-3">
                  {["Real project building", "Debugging without hand-holding", "Career pivots and transitions", "Staying motivated over 12+ weeks"].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 rounded-xl h-64 md:h-96 flex items-center justify-center border border-slate-700">
              <div className="text-center">
                <div className="text-6xl mb-2">⚡</div>
                <p className="text-slate-400 font-body">Chaos → Clarity → Competence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Agent Squad */}
      <section id="agents" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-4 text-slate-900">
            Your 5-Agent Squad
          </h2>
          <p className="text-center text-slate-600 mb-16 text-lg">
            Meet the team that coaches you to mastery.
          </p>

          <div className="grid md:grid-cols-5 gap-6">
            {agents.map((agent, idx) => (
              <div key={agent.id} className="bg-white rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 font-semibold flex items-center justify-center mb-4 font-body">
                  {idx + 1}
                </div>
                <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">{agent.name}</h3>
                <p className="text-sm text-slate-600 font-body">{agent.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coach vs Tutor */}
      <section className="py-20 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-12 text-white">
            Coach vs Tutor
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Tutor */}
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <h3 className="font-heading text-2xl font-semibold text-slate-300 mb-6 flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                Traditional Tutor
              </h3>
              <ul className="space-y-3">
                {["Answers your questions", "Explains concepts", "Assigns homework", "Tracks progress"].map((item) => (
                  <li key={item} className="text-slate-400 flex items-start gap-3">
                    <span className="text-slate-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coach */}
            <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-xl p-8 border border-indigo-600 relative">
              <div className="absolute -top-4 -right-4 bg-cyan-400 text-slate-900 px-3 py-1 rounded-full text-xs font-semibold">
                WINNER
              </div>
              <h3 className="font-heading text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                <Lightbulb className="h-6 w-6" />
                FORGE Coach
              </h3>
              <ul className="space-y-3">
                {["Guides your thinking", "Builds your intuition", "Pushes you into real work", "Celebrates the wins", "Adjusts as you grow"].map((item) => (
                  <li key={item} className="text-indigo-100 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-center mb-4 text-slate-900">
            Simple Pricing
          </h2>
          <p className="text-center text-slate-600 mb-16 text-lg">
            Choose the plan that fits your goals.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Individual Plan */}
            <div className="bg-white rounded-xl p-8 border border-slate-200">
              <h3 className="font-heading text-2xl font-semibold text-slate-900 mb-2">For Individuals</h3>
              <p className="text-slate-600 mb-6 text-sm">Perfect for students and career changers</p>
              <div className="mb-8">
                <span className="font-heading text-5xl font-semibold text-slate-900">₹499</span>
                <span className="text-slate-600 ml-2">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "5 personalized roadmaps",
                  "Unlimited agent coaching",
                  "Weekly progress reviews",
                  "Community access",
                  "Roadmap history (12 months)",
                ].map((feature) => (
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

            {/* Institution Plan */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 border border-slate-700">
              <h3 className="font-heading text-2xl font-semibold text-white mb-2">For Institutions</h3>
              <p className="text-slate-300 mb-6 text-sm">Scale coaching across your students</p>
              <div className="mb-8">
                <span className="font-heading text-3xl font-semibold text-white">Custom Pricing</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited students & roadmaps",
                  "Custom agent configuration",
                  "Institutional dashboard",
                  "Analytics & reporting",
                  "White-label option",
                  "Dedicated support",
                ].map((feature) => (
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

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-white mb-8">
            Ready to become the person you are studying to be?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Stop spinning your wheels. Start shipping real projects. Your personalized AI coach is ready.
          </p>
          <a
            href="/auth"
            className="inline-flex px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-slate-100 transition-all font-semibold flex items-center gap-2 text-lg shadow-xl hover:shadow-2xl"
          >
            Start My AI Roadmap
            <ArrowRight className="h-5 w-5" />
          </a>
          <p className="text-indigo-100 text-sm mt-6">
            Join 1000+ students who shipped their first project
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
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
                <li><a href="#" className="hover:text-white transition-colors">Methodology</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Agents</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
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
