import { NextRequest, NextResponse } from "next/server";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function getAudienceId(apiKey: string): Promise<string | null> {
  const preset = process.env.RESEND_AUDIENCE_ID;
  if (preset) return preset;
  const res = await fetch("https://api.resend.com/audiences", {
    headers: { "Authorization": `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.data?.[0]?.id ?? null;
}

// Returns "added" | "already_exists" | "error"
async function addContact(apiKey: string, audienceId: string, email: string): Promise<"added" | "already_exists" | "error"> {
  const res = await fetch(
    `https://api.resend.com/audiences/${audienceId}/contacts`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, unsubscribed: false }),
    }
  );
  if (res.ok) return "added";
  if (res.status === 422) return "already_exists"; // Resend returns 422 when email already in audience
  console.error("[waitlist] Contact add error:", await res.json().catch(() => ({})));
  return "error";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = (body?.email ?? "").trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL ?? "waitlist@flowkast.app";
    const from = `Flowkast <${fromEmail}>`;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://flowkast.app";

    // Dev fallback — no API key
    if (!apiKey) {
      console.log(`[waitlist] Dev mode — email received: ${email}`);
      return NextResponse.json({ message: "Success." }, { status: 200 });
    }

    const audienceId = await getAudienceId(apiKey);

    // ── Add contact + duplicate check in one API call ────────────────
    if (audienceId) {
      const result = await addContact(apiKey, audienceId, email);

      if (result === "already_exists") {
        console.log(`[waitlist] Already subscribed: ${email}`);
        return NextResponse.json({ message: "already_subscribed" }, { status: 200 });
      }

      if (result === "error") {
        return NextResponse.json({ error: "Could not add you to the list. Please try again." }, { status: 500 });
      }
    }

    // ── Send welcome email ───────────────────────────────────────────
    const unsubscribeUrl = `${appUrl}/api/unsubscribe?email=${encodeURIComponent(email)}`;

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "You're subscribed — welcome to Flowkast 🎉",
        // List-Unsubscribe header: email clients (Gmail, Outlook) show a native unsubscribe button
        headers: {
          "List-Unsubscribe": `<${unsubscribeUrl}>, <mailto:${fromEmail}?subject=Unsubscribe>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Welcome to Flowkast</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080d18; font-family: 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
    .outer { background: #080d18; padding: 40px 16px; }
    .card { background: #0d1426; border: 1px solid #1e2d4a; border-radius: 20px; max-width: 560px; margin: 0 auto; overflow: hidden; }
    .top-bar { background: #00e5aa; height: 4px; }
    .body { padding: 40px 40px 32px; }
    .logo-row { display: flex; align-items: center; gap: 10px; margin-bottom: 36px; }
    .logo-icon { width: 38px; height: 38px; background: #00e5aa; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; }
    .logo-name { font-size: 18px; font-weight: 700; color: #ffffff; letter-spacing: -0.3px; }
    .badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(0,229,170,0.1); border: 1px solid rgba(0,229,170,0.25); border-radius: 100px; padding: 5px 12px; margin-bottom: 24px; }
    .badge-dot { width: 7px; height: 7px; background: #00e5aa; border-radius: 50%; }
    .badge-text { font-size: 11px; font-weight: 600; color: #00e5aa; text-transform: uppercase; letter-spacing: 0.8px; }
    h1 { font-size: 26px; font-weight: 700; color: #ffffff; line-height: 1.35; margin-bottom: 16px; }
    .teal { color: #00e5aa; }
    .body-text { font-size: 15px; line-height: 1.75; color: #94a3b8; margin-bottom: 28px; }
    .divider { height: 1px; background: #1e2d4a; margin: 28px 0; }
    .section-title { font-size: 12px; font-weight: 600; color: #475569; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 18px; }
    .step-row { display: flex; gap: 14px; margin-bottom: 18px; align-items: flex-start; }
    .step-num { width: 26px; height: 26px; background: rgba(0,229,170,0.1); border: 1px solid rgba(0,229,170,0.25); border-radius: 8px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #00e5aa; }
    .step-text { font-size: 14px; color: #94a3b8; line-height: 1.6; padding-top: 3px; }
    .step-text strong { color: #ffffff; }
    .cta-box { background: rgba(0,229,170,0.06); border: 1px solid rgba(0,229,170,0.15); border-radius: 14px; padding: 24px; margin: 28px 0; }
    .cta-box p { font-size: 14px; color: #94a3b8; line-height: 1.6; }
    .sign { font-size: 15px; color: #cbd5e1; margin-bottom: 4px; }
    .footer { background: #080d18; padding: 20px 40px; border-top: 1px solid #1e2d4a; }
    .footer p { font-size: 12px; color: #334155; line-height: 1.8; }
    .footer a { color: #00e5aa; text-decoration: none; }
  </style>
</head>
<body>
  <div class="outer">
    <div class="card">
      <div class="top-bar"></div>
      <div class="body">
        <div class="logo-row">
          <div class="logo-icon">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
              <path d="M8 1.5L13.5 4.5v7L8 14.5 2.5 11.5v-7L8 1.5z" stroke="#080d18" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M8 5v6M5.5 6.5L8 5l2.5 1.5" stroke="#080d18" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="logo-name">Flowkast</span>
        </div>

        <div class="badge">
          <div class="badge-dot"></div>
          <span class="badge-text">You're subscribed</span>
        </div>

        <h1>We're genuinely happy<br/>you're here. <span class="teal">Welcome.</span></h1>

        <p class="body-text">
          You've joined the waitlist for Flowkast — the budgeting app banks will
          never build for you. You're one of the first people to know it exists,
          and that means a lot to us.
        </p>

        <div class="divider"></div>
        <p class="section-title">What happens next</p>

        <div class="step-row">
          <div class="step-num">1</div>
          <div class="step-text"><strong>You're on the list.</strong> Your spot is confirmed. No action needed.</div>
        </div>
        <div class="step-row">
          <div class="step-num">2</div>
          <div class="step-text"><strong>We'll email you when early access opens.</strong> You'll get first access and launch-day pricing — no chasing required.</div>
        </div>
        <div class="step-row">
          <div class="step-num">3</div>
          <div class="step-text"><strong>Your feedback shapes the product.</strong> Reply to this email with anything you'd want from a tool like this. We read every one.</div>
        </div>

        <div class="divider"></div>

        <div class="cta-box">
          <p>Flowkast gives you real disposable income clarity, pay-cycle-aware planning, and early debt warnings — everything your bank was never designed to show you.</p>
        </div>

        <p class="sign">— <strong>The Flowkast team</strong></p>
        <p style="font-size:13px; color:#475569; margin-top:6px;">Built in the UK 🇬🇧 &nbsp;·&nbsp; 10% of profits go to financial literacy charities</p>
      </div>

      <div class="footer">
        <p>
          You received this because you signed up at <a href="https://flowkast.app">flowkast.app</a>.<br/>
          Don't want to hear from us? <a href="${unsubscribeUrl}">Unsubscribe here</a>
          &nbsp;or reply with "unsubscribe" and we'll remove you immediately.
        </p>
      </div>
    </div>
  </div>
</body>
</html>`,
      }),
    });

    if (!emailRes.ok) {
      const emailErr = await emailRes.json().catch(() => ({}));
      console.error("[waitlist] Welcome email failed:", emailErr);
    }

    console.log(`[waitlist] ✓ ${email} subscribed`);
    return NextResponse.json({ message: "Success." }, { status: 200 });

  } catch (error) {
    console.error("[waitlist] Unexpected error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
