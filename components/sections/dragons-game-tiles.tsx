import Link from "next/link";

// HOME — WHAT'S A DRAGONS GAME?
// Four photo tiles with 2-word labels. Stolen directly from the Bananas "why you'll love it" grid.
// v0 prompt target: "4-up photo grid with large condensed caps labels, slight image darkening, hover zoom."
const tiles = [
  { label: "Fireworks", sub: "Every Friday", href: "/promo-nights" },
  { label: "Kids Run", sub: "Postgame tradition", href: "/community" },
  { label: "Dollar Dogs", sub: "Tuesdays", href: "/promo-nights" },
  { label: "Theme Nights", sub: "All summer", href: "/promo-nights" }
] as const;

export function DragonsGameTiles() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <p className="text-xs uppercase tracking-huge text-ember">What&apos;s a Dragons Game?</p>
        <h2 className="display mt-3 max-w-2xl text-4xl leading-tight tracking-punch md:text-6xl">
          Not just baseball.
          <br />
          <span className="text-bone-muted">A night you&apos;ll actually remember.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile) => (
            <Link
              key={tile.label}
              href={tile.href}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-ink-line bg-ink-soft"
            >
              {/* TODO: replace gradient with real <Image> once photo library is confirmed. */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-br from-ember-deep/40 via-ink to-ink transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <p className="display text-3xl leading-none tracking-punch text-bone md:text-4xl">
                  {tile.label}
                </p>
                <p className="mt-2 text-sm text-bone-muted">{tile.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
