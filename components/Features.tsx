"use client";
import { useEffect, useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Real Disposable Income",
    description:
      "Know exactly how much you have left after every fixed cost, debt repayment, and savings contribution. Not a rough estimate — a precise, up-to-date number.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 9h18M8 4v5M16 4v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Pay Cycle Planning",
    description:
      "Flowkast aligns to your actual payday — weekly, fortnightly, or monthly. Every calculation is anchored to when money actually lands in your account.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L4 7v7c0 5 8 7 8 7s8-2 8-7V7l-8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Debt Warning Signals",
    description:
      "Spot the moment debt payments start consuming a dangerous share of your income. Flowkast flags early warning signs before they become a crisis.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 20h18M5 20V10l7-6 7 6v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="9" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Weekly Budgets",
    description:
      "Break your monthly picture into manageable weekly slices. See exactly what you can spend each week and watch the number update in real time.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 17l4-5 4 3 4-6 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="4" cy="17" r="1.5" fill="currentColor"/>
        <circle cx="8" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
        <circle cx="16" cy="9" r="1.5" fill="currentColor"/>
        <circle cx="20" cy="13" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: "Spending Forecasts",
    description:
      "Project your financial position weeks ahead. Know before the month ends whether you're on track — or quietly heading into the red.",
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 3h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Zero Bank Bias",
    description:
      "No sponsored products. No upsells. No incentive to keep you borrowing. Flowkast is built for your financial health — not to profit from your debt.",
  },
];

export function Features() {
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
      id="features"
      className="bg-[#080d18] py-24"
      aria-labelledby="features-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="reveal mb-4">
            <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
              Why Flowkast
            </span>
          </div>
          <h2
            id="features-heading"
            className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight mb-4"
          >
            Everything your bank dashboard{" "}
            <span className="text-slate-400">never thought to include.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed">
            Built from the ground up with a single question: what would a
            financial tool look like if it were truly on your side?
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, description }, i) => {
            const delay = i < 3
              ? `reveal-delay-${i + 1}`
              : `reveal-delay-${i - 2}`;
            return (
              <div
                key={title}
                className={`reveal ${delay} group bg-[#0d1426] border border-[#1e2d4a] hover:border-[rgba(0,229,170,0.25)] rounded-2xl p-6 transition-all duration-200 cursor-default`}
              >
                <div className="w-11 h-11 rounded-xl bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] flex items-center justify-center text-[#00e5aa] mb-5">
                  {icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
