import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In - FORGE AI" },
      { name: "description", content: "Sign in to your FORGE AI account." },
    ],
  }),
  component: LoginPage,
});

// Reference to user store (same as signup)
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

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!formData.email) {
        throw new Error("Please enter your email");
      }
      if (!formData.password) {
        throw new Error("Please enter your password");
      }

      // Check user credentials
      const user = users[formData.email];
      if (!user || user.password !== formData.password) {
        throw new Error("Invalid email or password");
      }

      // Create token
      const token = btoa(`${formData.email}:${Date.now()}`);
      const userData = {
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
      };

      if (typeof window !== "undefined") {
        localStorage.setItem("authToken", token);
        localStorage.setItem("userData", JSON.stringify(userData));
      }

      // Redirect to dashboard
      navigate({ to: "/dashboard" });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 relative min-h-screen">
      <AnimatedBackground />

      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-heading text-2xl font-semibold text-slate-900">
            FORGE<span className="text-indigo-600">.AI</span>
          </a>
        </div>
      </nav>

      <section className="py-20 px-4 relative z-10 flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl backdrop-blur">
            <h1 className="font-heading text-3xl font-semibold text-slate-900 mb-2 text-center">
              Welcome Back
            </h1>
            <p className="text-center text-slate-600 mb-8">
              Sign in to continue your learning journey
            </p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-600 hover:text-slate-900"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <div className="mt-6 space-y-3">
              <a href="/forgot-password" className="block text-center text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
                Forgot Password?
              </a>
            </div>

            <p className="text-center text-slate-600 mt-8">
              Don't have an account?{" "}
              <a href="/signup" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                Create Account
              </a>
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p>&copy; 2026 FORGE.AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
