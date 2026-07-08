import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Calendar, Zap } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog - FORGE AI" },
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
  const [selectedCategory, setSelectedCategory] = useState("ai");
  const [learningGoal, setLearningGoal] = useState("");
  const [generatedRoadmap, setGeneratedRoadmap] = useState<any>(null);

  const categories = [
    { id: "ai", label: "AI & Machine Learning", icon: "🤖" },
    { id: "web", label: "Web Development", icon: "🌐" },
    { id: "mobile", label: "Mobile Development", icon: "📱" },
    { id: "data", label: "Data Science", icon: "📊" },
    { id: "devops", label: "DevOps & Cloud", icon: "⚙️" },
    { id: "blockchain", label: "Blockchain", icon: "⛓️" },
    { id: "cybersecurity", label: "Cybersecurity", icon: "🔒" },
    { id: "game", label: "Game Development", icon: "🎮" },
  ];

  const handleGenerateRoadmap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!learningGoal.trim()) return;

    const category = categories.find(c => c.id === selectedCategory);
    const roadmap = {
      title: `Learn ${learningGoal} in ${category?.label}`,
      category: category?.label,
      goal: learningGoal,
      duration: "5 weeks",
      weeks: [
        {
          week: 1,
          theme: "Foundations & Setup",
          tasks: ["Set up environment", "Learn core concepts", "Complete first project"]
        },
        {
          week: 2,
          theme: "Core Concepts",
          tasks: ["Deep dive learning", "Build projects", "Study best practices"]
        },
        {
          week: 3,
          theme: "Advanced Skills",
          tasks: ["Complex projects", "Optimize code", "Real-world problems"]
        },
        {
          week: 4,
          theme: "Specialization",
          tasks: ["Advanced techniques", "Portfolio projects", "Industry standards"]
        },
        {
          week: 5,
          theme: "Launch & Ship",
          tasks: ["Final project", "Deploy to production", "Share with community"]
        }
      ]
    };

    setGeneratedRoadmap(roadmap);
  };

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
      image: "??"
    },
    {
      title: "Debugging Like a Pro: Tips From Our Tutor Agent",
      excerpt: "Advanced debugging techniques that save hours of frustration when building real projects.",
      date: "May 20, 2026",
      category: "Tutorial",
      image: "??"
    },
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
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm text-slate-600 hover:text-slate-900">Home</a>
            <a href="/blog" className="text-sm text-indigo-600 font-medium">Blog</a>
            <a href="/auth" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm">
              Sign In
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-12 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-heading text-4xl font-bold text-slate-900 mb-4 text-center">
            Learning & Growth Stories
          </h1>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Real stories from students who went from tutorials to shipping real projects. Get inspired and start your journey today.
          </p>
        </div>
      </section>

      {/* Interactive Roadmap Generator */}
      <section className="py-12 px-4 relative z-10 bg-gradient-to-b from-indigo-50 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-lg mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="h-6 w-6 text-indigo-600" />
              <h2 className="font-heading text-2xl font-semibold text-slate-900">
                Generate Your Learning Roadmap
              </h2>
            </div>

            <form onSubmit={handleGenerateRoadmap} className="space-y-6">
              {/* Category Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-3">
                  What do you want to learn?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-3 rounded-lg font-medium text-sm transition-all ${
                        selectedCategory === cat.id
                          ? "bg-indigo-600 text-white shadow-lg"
                          : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                      }`}
                    >
                      <div className="text-lg mb-1">{cat.icon}</div>
                      {cat.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goal Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Describe what you want to achieve
                </label>
                <input
                  type="text"
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  placeholder="e.g., Build a chatbot with GPT-4"
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <button
                type="submit"
                disabled={!learningGoal.trim()}
                className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Zap className="h-5 w-5" />
                Generate My Roadmap
              </button>
            </form>

            {/* Generated Roadmap Display */}
            {generatedRoadmap && (
              <div className="mt-8 pt-8 border-t border-slate-200">
                <h3 className="font-heading text-xl font-bold text-slate-900 mb-4">
                  {generatedRoadmap.title}
                </h3>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600">Category</p>
                    <p className="font-semibold text-slate-900">{generatedRoadmap.category}</p>
                  </div>
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <p className="text-sm text-slate-600">Duration</p>
                    <p className="font-semibold text-slate-900">{generatedRoadmap.duration}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-semibold text-slate-900">5-Week Roadmap:</p>
                  {generatedRoadmap.weeks.map((week: any) => (
                    <div key={week.week} className="bg-slate-50 p-4 rounded-lg">
                      <p className="font-semibold text-slate-900 mb-2">
                        Week {week.week}: {week.theme}
                      </p>
                      <ul className="text-sm text-slate-600 space-y-1">
                        {week.tasks.map((task: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="text-indigo-600">✓</span> {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <a
                  href="/auth"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold"
                >
                  Start Your Journey
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-slate-900 mb-12">
            Featured Articles
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-40 bg-gradient-to-br from-indigo-200 to-cyan-200 flex items-center justify-center">
                  <span className="text-4xl">{article.image}</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="h-4 w-4" />
                      {article.date}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-semibold text-slate-900 mb-2">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-sm mb-4">
                    {article.excerpt}
                  </p>

                  <a
                    href="#"
                    className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 FORGE.AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
