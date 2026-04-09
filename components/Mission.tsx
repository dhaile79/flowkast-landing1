"use client";
import { useEffect, useRef } from "react";

const beliefs = [
  "Financial clarity is a right, not a premium feature",
  "Pay cycles matter more than monthly averages",
  "Debt visibility is the first step to debt freedom",
  "Your data should work for you, not against you",
];

export function Mission() {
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
      id="mission"
      className="bg-[#080d18] py-24"
      aria-labelledby="mission-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <div>
            {/* Eyebrow */}
            <div className="reveal mb-4">
              <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
                Our mission
              </span>
            </div>

            <h2
              id="mission-heading"
              className="reveal reveal-delay-1 font-display font-bold text-3xl sm:text-4xl lg:text-[2.5rem] text-white leading-tight tracking-tight mb-6"
            >
              Built against the system.{" "}
              <span className="text-slate-400">For the people it ignores.</span>
            </h2>

            <div className="reveal reveal-delay-2 space-y-4 text-lg text-slate-400 leading-relaxed">
              <p>
                Flowkast exists because the tools people need most — real spending clarity, honest debt tracking, pay-cycle-aware planning — have never been built by institutions that profit from financial confusion.
              </p>
              <p>
                We&apos;re not a bank. We have no interest in keeping you in debt. We built Flowkast to do the one thing banks were never designed to do:{" "}
                <span className="text-white font-medium">show you the complete, honest truth about your money.</span>
              </p>
            </div>
          </div>

          {/* Right — beliefs card */}
          <div className="reveal reveal-delay-3">
            <div className="bg-[#0d1426] border border-[#1e2d4a] rounded-2xl p-8">
              <p className="font-display font-bold text-white text-xl mb-6">What we believe</p>
              <ul className="space-y-4">
                {beliefs.map((belief) => (
                  <li key={belief} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2 4-4" stroke="#00e5aa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="text-slate-300 leading-snug">{belief}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
