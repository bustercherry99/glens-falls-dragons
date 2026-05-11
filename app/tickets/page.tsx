import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tickets",
  description: "Single-game, season, flex, group, birthday, picnic. All roads lead to Etix."
};

// TICKETS — conversion page. Do NOT build ticketing. Every CTA links out to Etix (PGCBL default).
//
// v0 prompt target: "Tiered offer grid, six cards, ember CTA on each, short benefit bullets, zero fluff."
const tiers = [
  { title: "Single Game", sub: "Walk-up or online", href: "/tickets/single" },
  { title: "Season Ticket", sub: "Every home game", href: "/tickets/season" },
  { title: "Flex Pack", sub: "10 games, your pick", href: "/tickets/flex" },
  { title: "Groups (20+)", sub: "Discount + reserved section", href: "/tickets/groups", id: "groups" },
  { title: "Birthday Parties", sub: "Run the bases. Kid for the day.", href: "/tickets/birthday" },
  { title: "Picnic Area", sub: "All-you-can-eat, private deck", href: "/tickets/picnic" }
];

export default function TicketsPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">The Easy Part</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Tickets</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Pick the ticket that fits the night. Everything routes through Etix.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.title}
            id={t.id}
            className="flex flex-col justify-between rounded-sm border border-ink-line bg-ink-soft p-6"
          >
            <div>
              <h2 className="display text-3xl tracking-punch">{t.title}</h2>
              <p className="mt-2 text-bone-muted">{t.sub}</p>
            </div>
            <Link
              href={t.href}
              className="display mt-6 inline-flex h-10 w-max items-center rounded-sm bg-ember px-5 text-sm tracking-huge text-bone hover:bg-ember-deep"
            >
              Buy on Etix
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
