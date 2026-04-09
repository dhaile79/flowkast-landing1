export default function UnsubscribedPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const ok = searchParams?.status !== "error";

  return (
    <main className="min-h-screen bg-[#080d18] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">

        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center ${
          ok
            ? "bg-[rgba(0,229,170,0.10)] border border-[rgba(0,229,170,0.25)]"
            : "bg-[rgba(239,68,68,0.10)] border border-[rgba(239,68,68,0.25)]"
        }`}>
          {ok ? (
            <svg className="w-8 h-8 text-[#00e5aa]" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M7 16l6 6 12-14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg className="w-8 h-8 text-red-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M10 10l12 12M22 10L10 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          )}
        </div>

        {ok ? (
          <>
            <h1 className="font-display text-2xl font-bold text-white mb-3">
              You&apos;ve been unsubscribed.
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              You won&apos;t receive any more emails from Flowkast. No hard feelings —
              if you ever want back in, the waitlist is always open.
            </p>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold text-white mb-3">
              Something went wrong.
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              We couldn&apos;t process your unsubscribe request. Please try again or
              reply to any of our emails and we&apos;ll remove you manually.
            </p>
          </>
        )}

        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#00e5aa] hover:text-[#00c99a] transition-colors duration-150"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M13 8H3M7 5L3 8l4 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to Flowkast
        </a>

      </div>
    </main>
  );
}
