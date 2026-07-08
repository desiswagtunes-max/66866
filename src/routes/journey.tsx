import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Your Journey - FORGE AI" },
      { name: "description", content: "Build your future with FORGE. Create your personalized learning roadmap." },
    ],
  }),
  component: JourneyPage,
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

function JourneyPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    goal: "",
    category: "ai",
    timeframe: "12"
  });
  const [roadmapGenerated, setRoadmapGenerated] = useState(false);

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

  const timeframes = [
    { value: "4", label: "4 Weeks (Intensive)" },
    { value: "8", label: "8 Weeks (Standard)" },
    { value: "12", label: "12 Weeks (Relaxed)" },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleGenerateRoadmap = () => {
    setRoadmapGenerated(true);
  };

  const getSelectedCategory = () => {
    return categories.find(c => c.id === formData.category);
  };

  return (
    <div className="bg-slate-50 relative min-h-screen">
      <AnimatedBackground />

      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <a href="/" className="text-sm text-slate-600 hover:text-slate-900">Back to Home</a>
        </div>
      </nav>

      <section className="py-12 px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          {!roadmapGenerated ? (
            <div>
              {/* Header */}
              <div className="text-center mb-12">
                <h1 className="font-heading text-5xl font-bold text-slate-900 mb-4">
                  Build your future with FORGE
                </h1>
                <p className="text-xl text-slate-600">
                  Tell us your goal, and FORGE will create your personalized learning roadmap, weekly projects, and progress plan.
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="flex justify-between mb-12">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold mb-2 transition-all ${
                        step >= num
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {step > num ? <CheckCircle2 className="h-6 w-6" /> : num}
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                      {num === 1 && "Basic Info"}
                      {num === 2 && "Your Goal"}
                      {num === 3 && "Category"}
                      {num === 4 && "Timeframe"}
                    </p>
                  </div>
                ))}
              </div>

              {/* Form */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-lg">
                {/* Step 1: Basic Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl font-semibold text-slate-900">Let's get to know you</h2>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Goal */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl font-semibold text-slate-900">What's your learning goal?</h2>

                    <div>
                      <label className="block text-sm font-semibold text-slate-900 mb-2">Describe your goal in detail</label>
                      <textarea
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        placeholder="e.g., Build an AI chatbot that can understand customer questions"
                        rows={5}
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
                      />
                    </div>

                    <p className="text-sm text-slate-500">
                      Be as specific as possible. What do you want to build? What problem will it solve?
                    </p>
                  </div>
                )}

                {/* Step 3: Category */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl font-semibold text-slate-900">Which category best fits?</h2>

                    <div className="grid grid-cols-2 gap-3">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setFormData({ ...formData, category: cat.id })}
                          className={`p-4 rounded-lg font-medium text-sm transition-all ${
                            formData.category === cat.id
                              ? "bg-indigo-600 text-white shadow-lg"
                              : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                          }`}
                        >
                          <div className="text-lg mb-1">{cat.icon}</div>
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 4: Timeframe */}
                {step === 4 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl font-semibold text-slate-900">How much time do you have?</h2>

                    <div className="space-y-3">
                      {timeframes.map((tf) => (
                        <button
                          key={tf.value}
                          onClick={() => setFormData({ ...formData, timeframe: tf.value })}
                          className={`w-full p-4 rounded-lg font-medium transition-all text-left ${
                            formData.timeframe === tf.value
                              ? "bg-indigo-600 text-white shadow-lg"
                              : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                          }`}
                        >
                          {tf.label}
                        </button>
                      ))}
                    </div>

                    <p className="text-sm text-slate-500">
                      You can always adjust this later based on your progress.
                    </p>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex gap-4 mt-8 pt-8 border-t border-slate-200">
                  <button
                    onClick={handlePrevious}
                    disabled={step === 1}
                    className="flex-1 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>

                  {step < 4 ? (
                    <button
                      onClick={handleNext}
                      className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      Next
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleGenerateRoadmap}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
                    >
                      <Zap className="h-5 w-5" />
                      Generate My Roadmap
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            // Success Screen
            <div className="bg-white rounded-2xl border border-slate-200 p-12 shadow-lg text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>

              <h2 className="font-heading text-4xl font-bold text-slate-900 mb-4">
                Your Roadmap is Ready! 🚀
              </h2>

              <div className="bg-indigo-50 p-8 rounded-xl border border-indigo-200 mb-8">
                <h3 className="font-heading text-xl font-semibold text-slate-900 mb-6">Your Journey:</h3>

                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <span className="text-indigo-600 font-bold">👤</span>
                    <div>
                      <p className="font-semibold text-slate-900">Student: {formData.name}</p>
                      <p className="text-sm text-slate-600">{formData.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-cyan-600 font-bold">🎯</span>
                    <div>
                      <p className="font-semibold text-slate-900">Goal: {formData.goal}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-indigo-600 font-bold">{getSelectedCategory()?.icon}</span>
                    <div>
                      <p className="font-semibold text-slate-900">Category: {getSelectedCategory()?.label}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold">⏱️</span>
                    <div>
                      <p className="font-semibold text-slate-900">Duration: {formData.timeframe} Weeks</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-lg text-slate-600 mb-8">
                Check your email for your personalized 5-week roadmap with daily tasks, weekly milestones, and project ideas.
              </p>

              <div className="flex flex-col gap-4">
                <a
                  href="/auth"
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
                >
                  Start Your Journey
                  <ArrowRight className="h-5 w-5" />
                </a>

                <a
                  href="/"
                  className="px-8 py-4 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-semibold"
                >
                  Back to Home
                </a>
              </div>
            </div>
          )}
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
