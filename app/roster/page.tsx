import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roster",
  description: "The 2026 Glens Falls Dragons — college players from across the country, one summer in the Adirondacks."
};

// ROSTER — grid of cards (photo, #, position, college, hometown, B/T, socials).
// Click-through to full profile. Coaches tab. Host Family link from this page.
//
// v0 prompt target: "Editorial player card grid, large jersey number, hover reveals hometown/college,
// filter by position + class year, coaches tab."
//
// Data source: Sanity `player` where season == currentSeason.
export default function RosterPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">2026 Squad</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Roster</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Thirty college players. One summer. Every one of them living with a Glens Falls host family.
      </p>

      {/* TODO: v0 — player card grid. See /components/sections/featured-player.tsx for card tone. */}
      <div className="mt-12 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
        Roster grid pending — will render from Sanity `player` documents.
      </div>
    </div>
  );
}
