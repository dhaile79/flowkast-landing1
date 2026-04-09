import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flowkast — Know What You Can Actually Afford",
  description:
    "Flowkast gives you real disposable income visibility, week-by-week pay cycle planning, and debt clarity — everything your bank never shows you.",
  openGraph: {
    title: "Flowkast — Know What You Can Actually Afford",
    description:
      "See your real disposable income. Plan every week. Break the debt cycle.",
    type: "website",
    url: "https://flowkast.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flowkast — Know What You Can Actually Afford",
    description: "See your real disposable income. Plan every week. Break the debt cycle.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
