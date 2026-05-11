import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "East Field",
  description: "Directions, parking, seating, bag policy, concessions, ADA, and the A–Z fan guide."
};

// EAST FIELD (ballpark) — directions, parking, seating chart, bag/cooler policy, concessions, ADA,
// A–Z Fan Guide. (Blueprint: steal Richmond CarMax Park ballpark page structure, scaled down.)
//
// v0 prompt target: "Ballpark info page, hero photo of the field, sectioned cards for each topic,
// interactive seating chart placeholder, A–Z accordion at bottom."
export default function EastFieldPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">The Ballpark</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">East Field</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Glens Falls, NY. Summer evenings. A breeze off the Hudson and the Adirondacks behind you.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Directions & Parking", s: "From the Northway, exit 18. Free lot out front." },
          { t: "Seating Chart", s: "Box, reserved, GA, picnic deck." },
          { t: "Bag & Cooler Policy", s: "Clear bags under 12x12x6. No outside alcohol." },
          { t: "Concessions", s: "Dollar Dogs on Tuesdays. Full beer list on tap." },
          { t: "ADA Access", s: "Wheelchair seating on the concourse. Elevator to upper box." },
          { t: "A–Z Fan Guide", s: "Everything from Autographs to Zero Tolerance." }
        ].map((c) => (
          <div key={c.t} className="rounded-sm border border-ink-line bg-ink-soft p-6">
            <h2 className="display text-2xl tracking-punch">{c.t}</h2>
            <p className="mt-2 text-bone-muted">{c.s}</p>
          </div>
        ))}
      </div>

      <section id="a-to-z" className="mt-20">
        <h2 className="display text-4xl tracking-punch">A–Z Fan Guide</h2>
        {/* TODO: v0 — accordion A through Z, each letter expandable. */}
        <div className="mt-6 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
          A–Z accordion pending — will render from Sanity `fanGuideEntry` documents.
        </div>
      </section>
    </div>
  );
}
