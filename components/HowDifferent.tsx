"use client";
import { useEffect, useRef } from "react";

const differences = [
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2L3 6v5c0 4.5 7 7 7 7s7-2.5 7-7V6l-7-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bank: "Shows you a balance",
    flowkast: "Shows you what that balance actually means",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 8h14M7 4v4M13 4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    bank: "Thinks in months",
    flowkast: "Plans around your actual pay cycle — weekly or fortnightly",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3v3M10 14v3M3 10h3M14 10h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    bank: "Profits from your debt",
    flowkast: "Built specifically to reduce it",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 15l4-4 3 3 5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="4" cy="15" r="1.2" fill="currentColor"/>
      </svg>
    ),
    bank: "Reacts after you overspend",
    flowkast: "Warns you before it happens",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 4a6 6 0 100 12A6 6 0 0010 4z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 7v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    bank: "Has no incentive to simplify",
    flowkast: "Obsesses over clarity and context",
  },
];

export function HowDifferent() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>(".reveal");
    const obs = new IntersectionObserver(
      (e) => e.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="bg-[#0d1426] py-24"
      aria-labelledby="how-different-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="reveal mb-4">
            <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
              How it works
            </span>
          </div>
          <h2
            id="how-different-heading"
            className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight mb-4"
          >
            Your bank shows you a number.{" "}
            <span className="text-slate-400">We show you the truth behind it.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed">
            Flowkast takes everything coming out of your account — bills, debt
            payments, savings goals — and tells you what&apos;s genuinely left.
            Not eventually. Right now. Week by week.
          </p>
        </div>

        {/* Comparison table */}
        <div className="reveal reveal-delay-2 bg-[#080d18] border border-[#1e2d4a] rounded-2xl overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[auto_1fr_1fr] border-b border-[#1e2d4a]">
            <div className="px-6 py-4 w-12" aria-hidden="true" />
            <div className="px-6 py-4 border-l border-[#1e2d4a]">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Your bank
              </span>
            </div>
            <div className="px-6 py-4 border-l border-[rgba(0,229,170,0.25)] bg-[rgba(0,229,170,0.10)]">
              <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
                Flowkast
              </span>
            </div>
          </div>

          {/* Rows */}
          {differences.map(({ icon, bank, flowkast }, i) => (
            <div
              key={i}
              className={`grid grid-cols-[auto_1fr_1fr] ${
                i < differences.length - 1 ? "border-b border-[#1e2d4a]" : ""
              }`}
            >
              {/* Icon */}
              <div className="px-4 py-5 flex items-center justify-center w-12 text-slate-600">
                {icon}
              </div>

              {/* Bank column */}
              <div className="px-6 py-5 border-l border-[#1e2d4a] flex items-center gap-2.5">
                <svg className="w-4 h-4 text-slate-600 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="text-sm text-slate-500">{bank}</span>
              </div>

              {/* Flowkast column */}
              <div className="px-6 py-5 border-l border-[rgba(0,229,170,0.25)] bg-[rgba(0,229,170,0.04)] flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#00e5aa] shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-sm font-medium text-white">{flowkast}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <div className="reveal reveal-delay-3 mt-10 text-center">
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00e5aa] hover:text-[#00c99a] transition-colors duration-150 cursor-pointer"
          >
            Get early access →
          </a>
        </div>

      </div>
    </section>
  );
}
