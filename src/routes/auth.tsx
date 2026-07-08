import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { LogIn, UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Auth - FORGE AI" },
      { name: "description", content: "Sign up or log in to FORGE AI." },
    ],
  }),
  component: AuthPage,
});

// Simple in-memory user store
const users: Record<string, { email: string; password: string; name: string; createdAt: string }> = {};

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2s"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4s"></div>
    </div>
  );
}

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [userToken, setUserToken] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        setUserToken(token);
        const userData = localStorage.getItem("userData");
        if (userData) {
          setUserData(JSON.parse(userData));
        }
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        if (!formData.email || !formData.password) {
          throw new Error("Email and password are required");
        }

        const user = users[formData.email];
        if (!user || user.password !== formData.password) {
          throw new Error("Invalid email or password");
        }

        const token = btoa(`${formData.email}:${Date.now()}`);
        const userData = { email: user.email, name: user.name, createdAt: user.createdAt };

        if (typeof window !== "undefined") {
          localStorage.setItem("authToken", token);
          localStorage.setItem("userData", JSON.stringify(userData));
        }

        setUserToken(token);
        setUserData(userData);
        setSuccess("Logged in successfully!");
        setFormData({ email: "", password: "", name: "" });
      } else {
        if (!formData.email || !formData.password || !formData.name) {
          throw new Error("Email, password, and name are required");
        }

        if (formData.password.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }

        if (!formData.email.includes("@")) {
          throw new Error("Invalid email address");
        }

        if (users[formData.email]) {
          throw new Error("Email already registered");
        }

        users[formData.email] = {
          email: formData.email,
          password: formData.password,
          name: formData.name,
          createdAt: new Date().toISOString(),
        };

        const token = btoa(`${formData.email}:${Date.now()}`);
        const userData = {
          email: formData.email,
          name: formData.name,
          createdAt: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          localStorage.setItem("authToken", token);
          localStorage.setItem("userData", JSON.stringify(userData));
        }

        setUserToken(token);
        setUserData(userData);
        setSuccess("Account created successfully!");
        setFormData({ email: "", password: "", name: "" });
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred. Please try again.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");
    }
    setUserToken(null);
    setUserData(null);
    setSuccess("Logged out successfully");
  };

  return (
    <div className="bg-slate-50 relative min-h-screen">
      <AnimatedBackground />

      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm text-slate-600 hover:text-slate-900">Home</a>
            {userToken && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <section className="py-20 px-4 relative z-10">
        <div className="max-w-md mx-auto">
          {!userToken ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-lg">
              <h1 className="font-heading text-3xl font-semibold text-slate-900 mb-8 text-center">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h1>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-700">{success}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      required={!isLogin}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Password</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    required
                    minLength={6}
                  />
                  {!isLogin && <p className="text-xs text-slate-500 mt-1">Minimum 6 characters</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50"
                >
                  {loading ? "..." : isLogin ? "Log In" : "Create Account"}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-600 mb-4">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                </p>
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError("");
                    setSuccess("");
                  }}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  {isLogin ? "Sign Up" : "Log In"}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden max-w-2xl">
              <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 p-8 text-white">
                <h1 className="font-heading text-4xl font-semibold mb-2">Welcome, {userData?.name}! 🚀</h1>
                <p className="text-indigo-100">Your AI career coaching journey starts here</p>
              </div>

              {success && (
                <div className="m-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-700">{success}</p>
                </div>
              )}

              <div className="p-8">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-indigo-50 p-4 rounded-lg text-center">
                    <div className="font-heading text-2xl font-bold text-indigo-600 mb-1">0</div>
                    <p className="text-xs text-slate-600">Roadmaps Created</p>
                  </div>
                  <div className="bg-cyan-50 p-4 rounded-lg text-center">
                    <div className="font-heading text-2xl font-bold text-cyan-600 mb-1">0%</div>
                    <p className="text-xs text-slate-600">Learning Progress</p>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg text-center">
                    <div className="font-heading text-2xl font-bold text-indigo-600 mb-1">0</div>
                    <p className="text-xs text-slate-600">Projects Completed</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-heading text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <a
                      href="/"
                      className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
                    >
                      <p className="font-semibold text-indigo-900 mb-1">Generate Roadmap</p>
                      <p className="text-xs text-indigo-700">Create a personalized learning path</p>
                    </a>
                    <a
                      href="/"
                      className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg hover:bg-cyan-100 transition-colors"
                    >
                      <p className="font-semibold text-cyan-900 mb-1">View Roadmaps</p>
                      <p className="text-xs text-cyan-700">See all your saved roadmaps</p>
                    </a>
                  </div>
                </div>

                <div className="mb-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <h3 className="font-heading text-sm font-semibold text-slate-900 mb-4">Account Information</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-slate-600 font-medium">Name</p>
                      <p className="text-slate-900">{userData?.name}</p>
                    </div>
                    <div>
                      <p className="text-slate-600 font-medium">Email</p>
                      <p className="text-slate-900">{userData?.email}</p>
                    </div>
                    <div>
                      <p className="text-slate-600 font-medium">Member Since</p>
                      <p className="text-slate-900">{new Date(userData?.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-cyan-50 p-6 rounded-lg border border-indigo-200 mb-8">
                  <h3 className="font-heading text-lg font-semibold text-slate-900 mb-3">Getting Started</h3>
                  <ol className="space-y-2 text-sm text-slate-700">
                    <li><span className="font-semibold">1.</span> Go to home and select a category</li>
                    <li><span className="font-semibold">2.</span> Describe what you want to learn</li>
                    <li><span className="font-semibold">3.</span> Get your personalized 5-week roadmap</li>
                    <li><span className="font-semibold">4.</span> Start your first week and ship!</li>
                  </ol>
                </div>

                <div className="flex gap-3">
                  <a
                    href="/"
                    className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-center"
                  >
                    Start Learning
                  </a>
                  <button
                    onClick={handleLogout}
                    className="flex-1 px-6 py-3 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-medium"
                  >
                    Logout
                  </button>
                </div>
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
