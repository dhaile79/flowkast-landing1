import { NextRequest, NextResponse } from "next/server";

// GET /api/unsubscribe?email=xxx
// Called when user clicks the unsubscribe link in their email
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email")?.toLowerCase().trim();

  if (!email) {
    return NextResponse.redirect(new URL("/unsubscribed?status=error", req.url));
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.redirect(new URL("/unsubscribed?status=ok", req.url));
  }

  try {
    // Auto-fetch audience ID
    let audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!audienceId) {
      const audRes = await fetch("https://api.resend.com/audiences", {
        headers: { "Authorization": `Bearer ${apiKey}` },
      });
      if (audRes.ok) {
        const audData = await audRes.json();
        audienceId = audData?.data?.[0]?.id;
      }
    }

    if (audienceId) {
      // Find contact by email then mark as unsubscribed
      const listRes = await fetch(
        `https://api.resend.com/audiences/${audienceId}/contacts`,
        { headers: { "Authorization": `Bearer ${apiKey}` } }
      );

      if (listRes.ok) {
        const listData = await listRes.json();
        const contact = listData?.data?.find(
          (c: { email: string; id: string }) => c.email === email
        );

        if (contact?.id) {
          await fetch(
            `https://api.resend.com/audiences/${audienceId}/contacts/${contact.id}`,
            {
              method: "PATCH",
              headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ unsubscribed: true }),
            }
          );
          console.log(`[unsubscribe] ✓ ${email} unsubscribed`);
        }
      }
    }

    return NextResponse.redirect(new URL("/unsubscribed?status=ok", req.url));
  } catch (error) {
    console.error("[unsubscribe] Error:", error);
    return NextResponse.redirect(new URL("/unsubscribed?status=error", req.url));
  }
}
