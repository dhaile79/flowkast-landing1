"use client";
import { useEffect, useRef } from "react";

function PhoneMockup() {
  return (
    <div className="relative w-[260px] mx-auto animate-float">
      {/* Radial glow behind phone */}
      <div
        className="absolute inset-0 scale-110 rounded-[2.5rem] blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 60% 40%, #00e5aa 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Phone shell */}
      <div className="phone-glow relative rounded-[2.5rem] bg-[#0d1426] border border-[rgba(0,229,170,0.25)] overflow-hidden shadow-2xl" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
        {/* Notch */}
        <div className="mx-auto mb-3 w-16 h-1.5 rounded-full bg-[#1e2d4a]" aria-hidden="true" />

        {/* Screen content */}
        <div className="px-4 space-y-4">

          {/* Top bar */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-medium">Disposable Income</span>
            <span className="text-[10px] bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] text-[#00e5aa] px-2 py-0.5 rounded-full font-medium">This week</span>
          </div>

          {/* Ring */}
          <div className="flex justify-center">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-label="£847 disposable income ring">
                <circle cx="50" cy="50" r="40" stroke="#1e2d4a" strokeWidth="8" fill="none" />
                <circle
                  cx="50" cy="50" r="40"
                  stroke="#00e5aa" strokeWidth="8" fill="none"
                  strokeDasharray="188 251"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 6px rgba(0,229,170,0.6))" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-display font-bold text-white leading-none">£847</span>
                <span className="text-[9px] text-slate-400 mt-0.5">weekly</span>
              </div>
            </div>
          </div>

          {/* Spending vs Budget bar chart */}
          <div>
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-2">Spending vs Budget</p>
            <div className="flex items-end gap-1.5 h-10">
              {[
                { day: "Mon", h: "80%", active: true },
                { day: "Tue", h: "55%", active: true },
                { day: "Wed", h: "90%", active: true },
                { day: "Thu", h: "40%", active: false },
              ].map(({ day, h, active }) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-sm"
                    style={{
                      height: h,
                      background: active ? "#00e5aa" : "rgba(0,229,170,0.25)",
                      minHeight: "6px",
                    }}
                    aria-hidden="true"
                  />
                  <span className="text-[8px] text-slate-500">{day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming bills */}
          <div>
            <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-2">Upcoming Bills</p>
            <div className="space-y-1.5">
              {[
                { name: "Netflix", amount: "£12.99" },
                { name: "Electricity", amount: "£48.00" },
                { name: "Phone Contract", amount: "£35.00" },
              ].map(({ name, amount }) => (
                <div key={name} className="flex items-center justify-between bg-[#0f1a30] rounded-lg px-2.5 py-1.5">
                  <span className="text-[10px] text-slate-300">{name}</span>
                  <span className="text-[10px] font-semibold text-white">{amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next payday mini card */}
          <div className="flex items-center gap-2 bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] rounded-xl px-3 py-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5aa] shrink-0" style={{ boxShadow: "0 0 6px #00e5aa" }} aria-hidden="true" />
            <span className="text-[10px] text-[#00e5aa] font-medium">Next payday in 4 days</span>
          </div>
        </div>

        {/* Home bar */}
        <div className="mx-auto mt-4 w-20 h-1 rounded-full bg-[#1e2d4a]" aria-hidden="true" />
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-[#080d18]"
      aria-label="Hero"
    >
      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Radial teal gradient top-right */}
      <div
        className="absolute top-0 right-0 w-[55%] h-[65%] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 10%, rgba(0,229,170,0.12) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — copy */}
          <div>
            {/* Badge */}
            <div className="reveal mb-6 inline-flex items-center gap-2 bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)] text-[#00e5aa] text-xs font-semibold px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00e5aa] animate-pulse" aria-hidden="true" />
              NOW IN EARLY ACCESS
            </div>

            {/* Headline */}
            <h1 className="reveal reveal-delay-1 font-display font-bold text-5xl sm:text-6xl leading-[1.05] tracking-tight text-white mb-6">
              The budgeting app{" "}
              <span className="text-[#00e5aa]">banks</span> will never
              <br />
              build for you.
            </h1>

            {/* Subtext */}
            <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-8 max-w-lg">
              Complete visibility over your money. Every penny tracked. Every week planned. Every pay cycle understood before it happens. Not just your balance — your real financial picture.
            </p>

            {/* CTAs */}
            <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 bg-[#00e5aa] hover:bg-[#00c99a] text-[#080d18] font-semibold px-6 py-3 rounded-lg transition-colors duration-150 cursor-pointer shadow-[0_0_20px_rgba(0,229,170,0.25)]"
              >
                Join the Waitlist — It&apos;s Free
              </a>
              <a
                href="#mission"
                className="inline-flex items-center justify-center gap-2 border border-[rgba(0,229,170,0.25)] hover:border-[#00e5aa] hover:bg-[rgba(0,229,170,0.10)] text-[#00e5aa] font-medium px-6 py-3 rounded-lg transition-all duration-150 cursor-pointer"
              >
                Read Our Mission
              </a>
            </div>

            {/* Trust row */}
            <div className="reveal reveal-delay-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
              <span>🔒 Bank-level encryption</span>
              <span className="text-[#1e2d4a]">·</span>
              <span>🛡 Built against the system</span>
              <span className="text-[#1e2d4a]">·</span>
              <span>💚 10% profits to charity</span>
            </div>
          </div>

          {/* Right — phone mockup */}
          <div className="reveal reveal-delay-2 hidden lg:flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
