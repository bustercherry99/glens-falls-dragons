import Link from "next/link";

// HOME — FEATURED PLAYER
// Spotlight card. Rotate via Sanity `featuredPlayerRef` on a site-settings singleton.
// v0 prompt target: "Large editorial player card, split photo/type, heavy tracking on stats row."
export function FeaturedPlayer() {
  return (
    <section className="py-20 md:py-28">
      <div className="container grid items-center gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-ink-line bg-ink-soft">
          {/* TODO: replace with Sanity-hosted player photo. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-ember-deep/30 via-ink to-ink"
          />
          <div className="absolute bottom-4 left-4 display text-8xl leading-none tracking-punch text-bone/80">
            22
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-huge text-ember">Featured Player</p>
          <h2 className="display mt-3 text-5xl leading-none tracking-punch md:text-7xl">
            Jack Bernard
          </h2>
          <p className="mt-2 text-bone-muted">OF · R/R · Siena College · Glens Falls, NY</p>

          <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-ink-line py-6">
            {[
              { k: "AVG", v: ".342" },
              { k: "HR", v: "6" },
              { k: "SB", v: "14" }
            ].map((s) => (
              <div key={s.k}>
                <dd className="display text-4xl tracking-punch text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] uppercase tracking-huge text-bone-muted">{s.k}</dt>
              </div>
            ))}
          </dl>

          <Link
            href="/roster"
            className="mt-8 inline-flex text-sm uppercase tracking-huge text-bone-muted hover:text-bone"
          >
            Meet the Roster →
          </Link>
        </div>
      </div>
    </section>
  );
}
