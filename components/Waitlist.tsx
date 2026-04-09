"use client";
import { useEffect, useRef, useState, FormEvent } from "react";

export function Waitlist() {
  const ref = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "already" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        if (data?.message === "already_subscribed") {
          setStatus("already");
        } else {
          setStatus("success");
        }
        setEmail("");
      } else {
        setErrorMsg(data?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection.");
      setStatus("error");
    }
  }

  return (
    <section
      ref={ref}
      id="waitlist"
      className="relative bg-[#030810] py-24 overflow-hidden"
      aria-labelledby="waitlist-heading"
    >
      {/* Decorative teal glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[rgba(0,229,170,0.07)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[rgba(0,229,170,0.04)] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">

        {/* Badge */}
        <div className="reveal mb-6 inline-flex items-center gap-2 border border-[rgba(0,229,170,0.3)] text-[#00e5aa] text-xs font-semibold px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e5aa] animate-pulse-slow" aria-hidden="true" />
          Now in development — be first in line
        </div>

        <h2
          id="waitlist-heading"
          className="reveal reveal-delay-1 font-display text-3xl sm:text-5xl font-bold text-white leading-tight tracking-tight mb-4"
        >
          Join the waitlist.
          <br />
          <span className="text-[#00e5aa]">It&apos;s free.</span>
        </h2>

        <p className="reveal reveal-delay-2 text-lg text-slate-400 leading-relaxed mb-10">
          Get early access, launch-day pricing, and a front-row seat to the
          budgeting app banks will never build for you.
        </p>

        {/* Form or success */}
        {status === "already" ? (
          <div className="reveal reveal-delay-2 flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[rgba(0,229,170,0.08)] border border-[rgba(0,229,170,0.2)] flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-[#00e5aa]" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 10v6M16 21v1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="font-display text-2xl font-bold text-white">You&apos;re already on the list!</p>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              That email is already subscribed. We&apos;ll be in touch when Flowkast launches — no need to sign up again.
            </p>
          </div>
        ) : status === "success" ? (
          <div className="reveal reveal-delay-2 flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[rgba(0,229,170,0.12)] border border-[rgba(0,229,170,0.3)] flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-[#00e5aa]" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M7 16l6 6 12-14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="font-display text-2xl font-bold text-white">You&apos;re on the list!</p>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Check your inbox — we&apos;ve sent you a confirmation. We&apos;ll be in
              touch when Flowkast launches.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="reveal reveal-delay-2"
            noValidate
            aria-label="Waitlist sign-up form"
          >
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="waitlist-email" className="sr-only">Email address</label>
              <input
                id="waitlist-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
                autoComplete="email"
                className="flex-1 px-4 py-3 rounded-xl bg-[#0d1426] border border-[#1e2d4a] text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[rgba(0,229,170,0.4)] focus:border-[rgba(0,229,170,0.5)] transition-all duration-150 text-sm disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "loading" || !email}
                className="inline-flex items-center justify-center gap-2 bg-[#00e5aa] text-[#080d18] font-bold px-6 py-3 rounded-xl hover:bg-[#00c99a] transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm whitespace-nowrap shadow-lg shadow-[rgba(0,229,170,0.2)]"
              >
                {status === "loading" ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="30" strokeDashoffset="10"/>
                    </svg>
                    Joining…
                  </>
                ) : (
                  <>
                    Join the Waitlist — It&apos;s Free
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            </div>

            {status === "error" && (
              <p className="mt-3 text-sm text-red-400" role="alert">{errorMsg}</p>
            )}

            <p className="mt-4 text-xs text-slate-600">
              No spam. No credit card. Unsubscribe any time.
            </p>
          </form>
        )}

        {/* Trust trio */}
        <div className="reveal reveal-delay-3 mt-12 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-xs text-slate-500">
          {["Free at launch", "No credit card", "Early access pricing"].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <svg className="w-3 h-3 text-[#00e5aa] shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {item}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
