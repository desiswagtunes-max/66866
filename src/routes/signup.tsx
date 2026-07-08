import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign Up - FORGE AI" },
      { name: "description", content: "Create your FORGE AI account and start your learning journey." },
    ],
  }),
  component: SignUpPage,
});

// Simple in-memory user store (same as auth.tsx)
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

function SignUpPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
      // Validation
      if (!formData.name.trim()) {
        throw new Error("Please enter your full name");
      }
      if (!formData.email.trim()) {
        throw new Error("Please enter your email");
      }
      if (!formData.email.includes("@")) {
        throw new Error("Please enter a valid email");
      }
      if (!formData.password) {
        throw new Error("Please enter a password");
      }
      if (formData.password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error("Passwords do not match");
      }
      if (users[formData.email]) {
        throw new Error("Email already registered");
      }

      // Create user
      users[formData.email] = {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        createdAt: new Date().toISOString(),
      };

      // Create token and save to localStorage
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

      setSuccess(true);
      setFormData({ name: "", email: "", password: "", confirmPassword: "" });

      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        navigate({ to: "/dashboard" });
      }, 1500);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-slate-50 relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="max-w-md w-full mx-4 relative z-10">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-slate-900 mb-2">
              Account Created!
            </h2>
            <p className="text-slate-600 mb-6">
              Welcome {formData.name}! Redirecting to your dashboard...
            </p>
          </div>
        </div>
      </div>
    );
  }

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
              Create Account
            </h1>
            <p className="text-center text-slate-600 mb-8">
              Join FORGE AI and start your learning journey
            </p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  disabled={loading}
                />
              </div>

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
                    placeholder="At least 6 characters"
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

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all pr-10"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-slate-600 hover:text-slate-900"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-slate-600 mt-8">
              Already have an account?{" "}
              <a href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                Sign In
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
