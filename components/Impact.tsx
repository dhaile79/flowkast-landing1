"use client";
import { useEffect, useRef } from "react";

const commitments = [
  {
    title: "Financial coaching partnerships",
    description:
      "Working with non-profit debt charities to give free access to users in hardship.",
  },
  {
    title: "Free forever tier",
    description:
      "Core features will remain free. Financial visibility shouldn't be a luxury.",
  },
  {
    title: "Open impact reporting",
    description:
      "Annual reports on debt reduction outcomes across the user base — no greenwashing.",
  },
];

export function Impact() {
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
      id="impact"
      className="relative bg-[#030810] py-24 overflow-hidden"
      aria-labelledby="impact-heading"
    >
      {/* Decorative gradient */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[rgba(0,229,170,0.06)] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — headline + stat */}
          <div>
            <div className="reveal mb-4">
              <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
                Social impact
              </span>
            </div>

            <h2
              id="impact-heading"
              className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight mb-6"
            >
              We exist to move money toward people,{" "}
              <span className="text-slate-400">not away from them.</span>
            </h2>

            <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-10">
              Flowkast pledges 10% of net profits toward financial literacy
              programmes and debt relief initiatives in the UK. The more
              people we help get clear, the more we can give back.
            </p>

            {/* Big stat */}
            <div className="reveal reveal-delay-3 inline-flex flex-col">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-bold text-white tracking-tight">10%</span>
                <span className="text-xl font-medium text-[#00e5aa]">of net profits</span>
              </div>
              <p className="mt-2 text-sm text-slate-400 max-w-xs">
                Ring-fenced for financial literacy programmes and debt relief
                charities — written into our founding charter.
              </p>
            </div>
          </div>

          {/* Right — commitment cards */}
          <div className="space-y-4">
            {commitments.map(({ title, description }, i) => (
              <div
                key={title}
                className={`reveal reveal-delay-${i + 1} p-5 rounded-2xl bg-[#0d1426] border border-[#1e2d4a] flex gap-4`}
              >
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#00e5aa]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">{title}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
