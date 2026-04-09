"use client";
import { useEffect, useRef } from "react";

const stats = [
  {
    number: "£3,700",
    label: "Average unsecured debt per UK household",
  },
  {
    number: "8.3M",
    label: "Adults in the UK classified as over-indebted",
  },
  {
    number: "1 in 3",
    label: "UK adults have less than £500 in savings",
  },
];

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>(".reveal");
    const obs = new IntersectionObserver(
      (e) => e.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="problem"
      className="bg-[#030810] py-24 overflow-hidden"
      aria-labelledby="problem-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Eyebrow */}
        <div className="reveal mb-3">
          <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
            The reality
          </span>
        </div>

        {/* Headline */}
        <h2
          id="problem-heading"
          className="reveal reveal-delay-1 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-tight tracking-tight mb-5 max-w-3xl"
        >
          UK households are drowning.{" "}
          <span className="text-slate-400">Banks profit from it.</span>
        </h2>

        {/* Subtext */}
        <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-12 max-w-2xl">
          8.3 million people in the UK are over-indebted. The average household carries £3,700 in unsecured debt at 24.7% APR. Most have no clear picture of where their money is going — or how to change it.
        </p>

        {/* Stat cards */}
        <div className="reveal reveal-delay-3 grid sm:grid-cols-3 gap-4 mb-12">
          {stats.map(({ number, label }) => (
            <div
              key={number}
              className="bg-[#0d1426] border border-[#1e2d4a] rounded-2xl px-6 py-7 relative overflow-hidden group"
            >
              {/* Teal accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#00e5aa] opacity-60 rounded-t-2xl" aria-hidden="true" />
              <p className="font-display font-bold text-4xl text-white mb-2 tabular-nums" style={{ textShadow: "0 0 20px rgba(0,229,170,0.3)" }}>
                {number}
              </p>
              <p className="text-sm text-slate-400 leading-snug">{label}</p>
            </div>
          ))}
        </div>

        {/* Blockquote */}
        <div className="reveal reveal-delay-2 max-w-3xl">
          <blockquote className="text-xl sm:text-2xl font-display font-semibold text-white leading-relaxed mb-0">
            &ldquo;Your bank knows exactly how much you owe them. It has no incentive to help you pay it off faster.&rdquo;
          </blockquote>
        </div>

        {/* Divider glow */}
        <div className="divider-glow mt-16" aria-hidden="true" />
      </div>
    </section>
  );
}
