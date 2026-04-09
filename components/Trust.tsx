"use client";
import { useEffect, useRef } from "react";

const principles = [
  {
    number: "01",
    title: "No dark patterns",
    body: "We will never design flows that confuse you into paying for something or staying subscribed. Cancellation is always one tap. Transparency is not optional.",
  },
  {
    number: "02",
    title: "No upsells in disguise",
    body: "We won't show you comparison tables for credit cards, loans, or financial products and call it 'helping you'. If it benefits us more than you, it doesn't ship.",
  },
  {
    number: "03",
    title: "Your data stays yours",
    body: "We don't sell data to brokers. We don't share financial behaviour with advertisers. Your information is used to improve your experience — nothing else.",
  },
  {
    number: "04",
    title: "Honest about limitations",
    body: "Flowkast is not a financial adviser. We'll always tell you when you should speak to one. We'd rather lose a user than give advice we're not qualified to give.",
  },
];

export function Trust() {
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
      className="bg-[#080d18] py-24 border-t border-[#1e2d4a]"
      aria-labelledby="trust-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-xl mb-16">
          <div className="reveal mb-4">
            <span className="text-xs font-semibold text-[#00e5aa] uppercase tracking-widest">
              Our principles
            </span>
          </div>
          <h2
            id="trust-heading"
            className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight mb-4"
          >
            We&apos;re asking for your trust.{" "}
            <span className="text-slate-400">Here&apos;s what we promise.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed">
            Finance apps have a history of turning users into products. We
            intend to break that pattern — in writing, in code, and in
            every design decision we make.
          </p>
        </div>

        {/* Principles grid */}
        <div className="grid sm:grid-cols-2 gap-8">
          {principles.map(({ number, title, body }, i) => (
            <div
              key={number}
              className={`reveal reveal-delay-${(i % 2) + 1}`}
            >
              <div className="flex items-start gap-5">
                <span className="text-xs font-mono font-semibold text-slate-600 mt-1 select-none">
                  {number}
                </span>
                <div>
                  <div className="h-px bg-[#00e5aa] w-10 mb-4 opacity-60" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-white mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="reveal reveal-delay-3 mt-16 bg-[#0d1426] border border-[#1e2d4a] rounded-2xl text-center p-8">
          <p className="font-display text-lg sm:text-xl font-semibold text-white leading-relaxed max-w-2xl mx-auto">
            &ldquo;The moment we stop being genuinely useful to you, we stop
            being a business worth running.&rdquo;
          </p>
          <p className="mt-3 text-sm text-slate-500">— Flowkast founding principle</p>
        </div>

      </div>
    </section>
  );
}
