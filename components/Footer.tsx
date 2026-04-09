export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030810] border-t border-[#1e2d4a]" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 font-display font-bold text-white text-lg mb-4"
              aria-label="Flowkast home"
            >
              <span className="w-8 h-8 rounded-lg bg-[#00e5aa] flex items-center justify-center shadow-lg shadow-[rgba(0,229,170,0.2)]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 1.5L13.5 4.5v7L8 14.5 2.5 11.5v-7L8 1.5z" stroke="#080d18" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M8 5v6M5.5 6.5L8 5l2.5 1.5" stroke="#080d18" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              Flowkast
            </a>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-5">
              Financial visibility banks were never designed to give you.
              Built for the side that actually needs it.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com/flowkast"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#0d1426] border border-[#1e2d4a] flex items-center justify-center text-slate-500 hover:text-[#00e5aa] hover:border-[rgba(0,229,170,0.3)] transition-colors duration-150 cursor-pointer"
                aria-label="Flowkast on X (Twitter)"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M12.5 2L8.2 6.9 13 12h-3.5L6.3 8.4 2 12H.5l4.6-5.2L1 2h3.5l3 4.1L11 2h1.5z" fill="currentColor"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/flowkast"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#0d1426] border border-[#1e2d4a] flex items-center justify-center text-slate-500 hover:text-[#00e5aa] hover:border-[rgba(0,229,170,0.3)] transition-colors duration-150 cursor-pointer"
                aria-label="Flowkast on LinkedIn"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M2.5 5h2v7h-2V5zm1-3a1.2 1.2 0 110 2.4A1.2 1.2 0 013.5 2zM6 5h1.9v.96C8.15 5.5 8.9 5 10 5c2 0 2.5 1.2 2.5 3V12h-2V8.5c0-.9-.35-1.5-1.1-1.5-.8 0-1.4.55-1.4 1.5V12H6V5z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">Product</p>
            <ul className="space-y-2.5" role="list">
              {[
                { label: "Features",     href: "#features"    },
                { label: "How it works", href: "#how-it-works"},
                { label: "Mission",      href: "#mission"     },
                { label: "Social impact",href: "#impact"      },
              ].map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-sm text-slate-500 hover:text-[#00e5aa] transition-colors duration-150 cursor-pointer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + CTA */}
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">Legal</p>
            <ul className="space-y-2.5 mb-6" role="list">
              {[
                { label: "Privacy policy",   href: "/privacy" },
                { label: "Terms of service", href: "/terms"   },
                { label: "Cookie policy",    href: "/cookies" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-sm text-slate-500 hover:text-[#00e5aa] transition-colors duration-150 cursor-pointer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#waitlist"
              className="inline-flex items-center gap-1.5 bg-[#00e5aa] text-[#080d18] text-sm font-bold px-4 py-2 rounded-lg hover:bg-[#00c99a] transition-colors duration-150 cursor-pointer shadow-md shadow-[rgba(0,229,170,0.15)]"
            >
              Join Waitlist
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#1e2d4a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-700">© {year} Flowkast. All rights reserved.</p>
          <p className="text-xs text-slate-700">Built in the UK 🇬🇧 &nbsp;·&nbsp; Not a regulated financial adviser</p>
        </div>
      </div>
    </footer>
  );
}
