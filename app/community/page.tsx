import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community",
  description: "Youth camps, host families, school visits, donations. The Dragons are a Glens Falls thing."
};

// COMMUNITY — youth camps · Host Family program · School visits · Donation requests.
// Blueprint: steal Bananas K-Club warmth + Cape Cod League community framing.
//
// v0 prompt target: "Warm but not saccharine community page, photo of kids + players,
// four program cards, donation request CTA at the bottom."
export default function CommunityPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">A Glens Falls Thing</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Community</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        The Dragons don&apos;t just play here. They live with your neighbors, coach your kids, and show up on game day.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {[
          { t: "Youth Camps", s: "Week-long baseball camps run by Dragons players and coaches. Ages 6–14." },
          { t: "Host Family Program", s: "Open your home for the summer. Feed a college kid. Get a lifelong friend.", id: "host-family" },
          { t: "School Visits", s: "Players visit Glens Falls elementary schools every spring. Reading, PE, career day." },
          { t: "Donation Requests", s: "Nonprofit raffle or silent auction? The Dragons donate tickets and signed gear." }
        ].map((p) => (
          <div key={p.t} id={p.id} className="rounded-sm border border-ink-line bg-ink-soft p-6">
            <h2 className="display text-3xl tracking-punch">{p.t}</h2>
            <p className="mt-2 text-bone-muted">{p.s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
