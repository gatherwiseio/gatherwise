import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
// Design tokens (primitives → gatherwise theme → components). See DESIGN.md.
import "./styles/tokens.css";
import Analytics from "./analytics";
import CurrentYear from "./CurrentYear";

// DM Sans is a variable font, so one file covers every weight
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  // Resolves every page's relative `alternates.canonical` (and any OG image
  // URL) against the apex domain. Without this Next emits no canonical at all.
  // Note: canonicals are set per-page, not here — a canonical on the root
  // layout is inherited by any child that doesn't declare its own, which would
  // point unrelated routes at "/".
  metadataBase: new URL("https://gatherwise.io"),
  title: "Gatherwise | Planning & CRM software for Event & Wedding Planners",
  description:
    "The all-in-one event planning and CRM software built for event and wedding planners — manage timelines, vendors, invoices, and clients in one place. Start free.",
  icons: {
    // ?v=2: the brown-square version; the query makes browsers drop the
    // cached old icon
    icon: "/favicon.png?v=2",
    // home-screen icon on iPhone/iPad (app/apple-icon.png, 180×180)
    apple: "/apple-icon.png",
  },
  verification: {
    other: {
      // Pinterest website claim (Settings > Link to Pinterest > Websites).
      "p:domain_verify": "81d4aa5374703c490f0fdf3f7a665ab6",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, ColorZilla, Dark
    // Reader, password managers) add attributes to <html>/<body> before React
    // hydrates, which logs a mismatch warning. This only ignores attribute
    // differences on these two tags, not anything inside them.
    <html
      lang="en"
      className={`${dmSans.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground" suppressHydrationWarning>
        <Analytics />
        {children}
        <CurrentYear />
      </body>
    </html>
  );
}
