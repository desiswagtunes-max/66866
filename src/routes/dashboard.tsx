import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogOut, BookOpen, TrendingUp, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard - FORGE AI" },
      { name: "description", content: "Your FORGE AI learning dashboard." },
    ],
  }),
  component: DashboardPage,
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

function DashboardPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      const userDataStr = localStorage.getItem("userData");

      if (!token || !userDataStr) {
        // Redirect to login if not authenticated
        navigate({ to: "/login" });
        return;
      }

      try {
        const data = JSON.parse(userDataStr);
        setUserData(data);
      } catch (err) {
        navigate({ to: "/login" });
      }
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");
    }
    navigate({ to: "/login" });
  };

  if (loading) {
    return (
      <div className="bg-slate-50 relative min-h-screen flex items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!userData) {
    return null;
  }

  return (
    <div className="bg-slate-50 relative min-h-screen">
      <AnimatedBackground />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">Welcome, {userData.name}!</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors text-sm font-medium"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="py-12 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-2xl p-8 text-white mb-12">
            <h1 className="font-heading text-4xl font-bold mb-2">
              Welcome, {userData.name}! 🚀
            </h1>
            <p className="text-indigo-100">
              Your AI career coaching journey starts here. Let's build something amazing together.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-lg">
                  <BookOpen className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Roadmaps Created</p>
                  <p className="font-heading text-3xl font-bold text-slate-900">0</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-cyan-100 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Learning Progress</p>
                  <p className="font-heading text-3xl font-bold text-slate-900">0%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-lg">
                  <CheckCircle2 className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Projects Completed</p>
                  <p className="font-heading text-3xl font-bold text-slate-900">0</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="/"
                className="p-6 bg-white rounded-xl border border-indigo-200 hover:shadow-lg transition-shadow"
              >
                <p className="font-semibold text-indigo-900 mb-2">📊 Generate Roadmap</p>
                <p className="text-sm text-indigo-700">Create a personalized learning path based on your goals</p>
              </a>
              <a
                href="/blog"
                className="p-6 bg-white rounded-xl border border-cyan-200 hover:shadow-lg transition-shadow"
              >
                <p className="font-semibold text-cyan-900 mb-2">📚 View Roadmaps</p>
                <p className="text-sm text-cyan-700">Access all your saved roadmaps and learning plans</p>
              </a>
            </div>
          </div>

          {/* Account Information */}
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-slate-900 mb-6">Account Information</h2>
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-slate-600">Full Name</p>
                  <p className="text-lg text-slate-900 mt-1">{userData.name}</p>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <p className="text-sm font-semibold text-slate-600">Email Address</p>
                  <p className="text-lg text-slate-900 mt-1">{userData.email}</p>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <p className="text-sm font-semibold text-slate-600">Member Since</p>
                  <p className="text-lg text-slate-900 mt-1">
                    {new Date(userData.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Getting Started */}
          <div className="bg-gradient-to-r from-indigo-50 to-cyan-50 rounded-xl border border-indigo-200 p-8 mb-12">
            <h2 className="font-heading text-2xl font-bold text-slate-900 mb-4">🎯 Getting Started</h2>
            <ol className="space-y-3 text-slate-700">
              <li><span className="font-semibold">1.</span> Visit the home page and select a learning category</li>
              <li><span className="font-semibold">2.</span> Describe exactly what you want to learn or build</li>
              <li><span className="font-semibold">3.</span> Get your personalized 5-week roadmap with daily tasks</li>
              <li><span className="font-semibold">4.</span> Start week 1 and commit to shipping your first project!</li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/"
              className="flex-1 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-semibold text-center"
            >
              Start Learning
            </a>
            <a
              href="/journey"
              className="flex-1 px-8 py-4 bg-slate-200 text-slate-900 rounded-xl hover:bg-slate-300 transition-colors font-semibold text-center"
            >
              Create New Roadmap
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 relative z-10 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 FORGE.AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
