import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Promo Nights",
  description: "Fireworks Fridays, Bark in the Park, Jersey Giveaways — every theme night of the 2026 season."
};

// PROMO NIGHTS — the page that sells the season.
// Massive visual grid of every theme night. Big photos, bold type, each linking to the game it happens on.
// (Blueprint: steal wholesale from Bananas — this is their killer move.)
//
// v0 prompt target: "Bold editorial grid, each cell is a full-bleed theme-night card with huge condensed
// caps title, date, and a 'Buy Tickets' CTA. Mixed asymmetric sizing allowed."
//
// Data source: Sanity `promoNight` where date >= today, sorted asc.
export default function PromoNightsPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">2026 Season</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Promo Nights</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Every home game has a reason to be there. Pick yours.
      </p>

      {/* TODO: v0 — massive theme-night grid. Inspiration: thesavannahbananas.com promo pages. */}
      <div className="mt-12 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
        Promo grid pending — will render from Sanity `promoNight` documents.
      </div>
    </div>
  );
}
