import { Link } from "@tanstack/react-router";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="font-heading text-2xl font-semibold text-slate-900">
          FORGE<span className="text-indigo-600">.AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="#methodology" className="text-sm text-slate-600 hover:text-slate-900">Methodology</a>
          <a href="#agents" className="text-sm text-slate-600 hover:text-slate-900">Agents</a>
          <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
          <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm">
            Start Coaching
          </button>
        </div>
      </div>
    </nav>
  );
}
