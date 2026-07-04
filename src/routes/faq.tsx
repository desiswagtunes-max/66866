import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — FORGE AI" },
      { name: "description", content: "Frequently asked questions about FORGE AI coaching." },
    ],
  }),
  component: FAQPage,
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

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-6 flex items-start justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-heading text-lg font-semibold text-slate-900">{question}</span>
        <ChevronDown className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pb-6 text-slate-600">
          {answer}
        </div>
      )}
    </div>
  );
}

function FAQPage() {
  const faqs = [
    {
      question: "How is FORGE different from online courses?",
      answer: "FORGE isn'\''t a course platform. It'\''s a coaching system. Instead of watching videos, you get a personalized roadmap, daily tasks, and 5 AI agents that guide you through real projects. You learn by doing, not watching."
    },
    {
      question: "Do I need coding experience to use FORGE?",
      answer: "FORGE works for absolute beginners and experienced developers alike. The Architect agent assesses your current level and designs a path tailored to where you are now."
    },
    {
      question: "How long does a typical roadmap take?",
      answer: "Roadmaps are customizable, but most take 8-12 weeks. You define the timeline when you set your goal. FORGE adjusts the pace based on your actual progress."
    },
    {
      question: "Can I use FORGE for my bootcamp/institution?",
      answer: "Yes! We offer institutional plans with custom pricing, analytics dashboards, and white-label options. Contact our sales team for details."
    },
    {
      question: "What happens if I get stuck?",
      answer: "That'\''s exactly what the Tutor agent is for. You can ask for help explaining concepts, debugging code, or understanding complex topics. The Nudger keeps you motivated to push through."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! You can generate one roadmap for free to experience how FORGE works. Then upgrade to the paid plan to unlock unlimited roadmaps and full agent access."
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
        </div>
      </nav>
      <section className="py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-center text-slate-900 italic mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-slate-600 text-center mb-16">
            Everything you need to know about FORGE AI.
          </p>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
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
