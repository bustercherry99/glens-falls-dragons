import Link from "next/link";

// HOME — NEXT HOME GAME
// Sticky card with countdown + Buy Tickets. MiLB pattern.
// Data source (later): Sanity `game` where isHome=true AND date >= today, sorted asc, first.
// For now, static placeholder so layout is real.
export function NextGameCard() {
  return (
    <section aria-labelledby="next-game-heading" className="border-y border-ink-line bg-ink-soft">
      <div className="container flex flex-col items-start gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-14">
        <div>
          <p className="text-xs uppercase tracking-huge text-ember">Next Home Game</p>
          <h2 id="next-game-heading" className="display mt-2 text-4xl tracking-punch md:text-5xl">
            Fri · Jun 5 · 7:05 PM
          </h2>
          <p className="mt-2 text-bone-muted">
            Dragons vs. Amsterdam Mohawks · <span className="text-ember">Opening Night Fireworks</span>
          </p>
        </div>

        {/* Countdown — swap to a client component that ticks every second once wired. */}
        <div className="grid grid-flow-col gap-6 text-center">
          {[
            { v: "45", l: "Days" },
            { v: "08", l: "Hrs" },
            { v: "22", l: "Min" }
          ].map((cell) => (
            <div key={cell.l}>
              <div className="display text-5xl leading-none tracking-punch text-bone">{cell.v}</div>
              <div className="mt-1 text-[10px] uppercase tracking-huge text-bone-muted">{cell.l}</div>
            </div>
          ))}
        </div>

        <Link
          href="/tickets"
          className="display inline-flex h-12 items-center rounded-sm bg-ember px-6 text-sm tracking-huge text-bone hover:bg-ember-deep"
        >
          Buy Tickets
        </Link>
      </div>
    </section>
  );
}
