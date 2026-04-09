"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Mission", href: "#mission" },
  { label: "Commitment", href: "#impact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080d18]/95 backdrop-blur-md border-b border-[#1e2d4a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 select-none cursor-pointer"
          aria-label="Flowkast home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#00e5aa] flex items-center justify-center shadow-[0_0_12px_rgba(0,229,170,0.4)]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2L13 5v6l-5 3-5-3V5l5-3z" fill="#080d18" stroke="#080d18" strokeWidth="0.5" strokeLinejoin="round"/>
              <path d="M8 5.5v5M5.5 7L8 5.5 10.5 7" stroke="#00e5aa" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="font-display font-bold text-lg text-white tracking-tight">Flowkast</span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-150 cursor-pointer"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#signin"
            className="text-sm font-medium text-[#00e5aa] border border-[rgba(0,229,170,0.25)] hover:border-[#00e5aa] hover:bg-[rgba(0,229,170,0.10)] px-4 py-2 rounded-lg transition-all duration-150 cursor-pointer"
          >
            Sign In
          </a>
          <a
            href="#waitlist"
            className="text-sm font-semibold bg-[#00e5aa] hover:bg-[#00c99a] text-[#080d18] px-4 py-2 rounded-lg transition-colors duration-150 cursor-pointer"
          >
            Join Waitlist
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-[rgba(0,229,170,0.10)] transition-colors cursor-pointer"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0d1426] border-b border-[#1e2d4a] px-4 py-5 space-y-1">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={close}
              className="block px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-[rgba(0,229,170,0.10)] hover:text-white transition-colors cursor-pointer"
            >
              {label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href="#signin"
              onClick={close}
              className="block w-full text-center text-sm font-medium text-[#00e5aa] border border-[rgba(0,229,170,0.25)] py-2.5 rounded-lg cursor-pointer"
            >
              Sign In
            </a>
            <a
              href="#waitlist"
              onClick={close}
              className="block w-full text-center bg-[#00e5aa] hover:bg-[#00c99a] text-[#080d18] text-sm font-semibold py-3 rounded-lg cursor-pointer transition-colors"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
