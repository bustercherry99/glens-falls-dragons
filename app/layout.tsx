import type { Metadata } from "next";
import { bodyFont, displayFont } from "@/lib/fonts";
import { LeagueStrip } from "@/components/league-strip";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://glensfallsdragons.com"),
  title: {
    default: "Glens Falls Dragons",
    template: "%s · Glens Falls Dragons"
  },
  description:
    "Summer nights at East Field. Fireworks, theme nights, and PGCBL baseball in the Adirondacks.",
  openGraph: {
    title: "Glens Falls Dragons",
    description:
      "Summer nights at East Field. Fireworks, theme nights, and PGCBL baseball in the Adirondacks.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Glens Falls Dragons"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen bg-ink text-bone font-body">
        <LeagueStrip />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
