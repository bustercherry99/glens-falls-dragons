import Link from "next/link";

// HOME — UPCOMING 5 GAMES STRIP
// Each row tagged with its theme night + Buy button.
// Data source (later): Sanity `game` where date >= today, sorted asc, first 5.
type Game = {
  date: string;
  opponent: string;
  home: boolean;
  promo?: string;
  ticketHref: string;
};

const placeholder: Game[] = [
  { date: "Fri · Jun 5 · 7:05p", opponent: "vs. Amsterdam Mohawks", home: true, promo: "Opening Night Fireworks", ticketHref: "/tickets" },
  { date: "Sat · Jun 6 · 7:05p", opponent: "vs. Amsterdam Mohawks", home: true, promo: "Jersey Giveaway", ticketHref: "/tickets" },
  { date: "Tue · Jun 9 · 7:05p", opponent: "at Saugerties Stallions", home: false, ticketHref: "/tickets" },
  { date: "Fri · Jun 12 · 7:05p", opponent: "vs. Utica Blue Sox", home: true, promo: "Fireworks Friday", ticketHref: "/tickets" },
  { date: "Sat · Jun 13 · 6:05p", opponent: "vs. Utica Blue Sox", home: true, promo: "Bark in the Park", ticketHref: "/tickets" }
];

export function UpcomingGames({ games = placeholder }: { games?: Game[] }) {
  return (
    <section aria-labelledby="upcoming-heading" className="border-t border-ink-line bg-ink-soft">
      <div className="container py-16 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-huge text-ember">Up Next</p>
            <h2 id="upcoming-heading" className="display mt-2 text-4xl tracking-punch md:text-5xl">
              The Next Five Games
            </h2>
          </div>
          <Link href="/schedule" className="text-sm uppercase tracking-huge text-bone-muted hover:text-bone">
            Full Schedule →
          </Link>
        </div>

        <ul className="mt-10 divide-y divide-ink-line border-y border-ink-line">
          {games.map((g, i) => (
            <li key={i} className="grid grid-cols-1 items-center gap-4 py-5 md:grid-cols-[180px_1fr_220px_140px]">
              <p className="display text-2xl tracking-punch text-bone">{g.date}</p>
              <div>
                <p className="text-base text-bone">{g.opponent}</p>
                <p className="text-xs uppercase tracking-huge text-bone-muted">
                  {g.home ? "East Field" : "Away"}
                </p>
              </div>
              <p className="text-sm text-ember">{g.promo ?? ""}</p>
              <div className="md:text-right">
                {g.home ? (
                  <Link
                    href={g.ticketHref}
                    className="display inline-flex h-10 items-center rounded-sm bg-ember px-5 text-sm tracking-huge text-bone hover:bg-ember-deep"
                  >
                    Tickets
                  </Link>
                ) : (
                  <span className="text-xs uppercase tracking-huge text-bone-muted">Away Game</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
