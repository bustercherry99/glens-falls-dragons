import Image from "next/image";
import Link from "next/link";

// HOME — HERO
// Dragon logo is the centerpiece — when fans land on the site they immediately see
// the team mark, not just text. Bold wordmark beside it. CTAs below.
// TODO: Once video footage arrives, swap the radial gradient bg for a muted autoplay
// <video> loop (crowd shots, fireworks). Overlay + logo/wordmark stay identical.
export function Hero() {
  return (
    <section
      aria-label="Glens Falls Dragons"
      className="grain relative isolate overflow-hidden bg-ink"
    >
      {/* Ember fire glow — radiates behind the logo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_30%_55%,rgba(224,74,31,0.18)_0%,rgba(10,10,10,0)_70%)]"
      />
      {/* Deep center hot-spot */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[22%] top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-ember-deep/20 blur-[80px]"
      />

      <div className="container flex min-h-[80vh] flex-col justify-center pb-20 pt-24 md:min-h-[88vh] md:pb-28 md:pt-28">
        <p className="text-xs uppercase tracking-huge text-ember">
          PGCBL · East Field · Glens Falls, NY
        </p>

        {/* Logo + wordmark side-by-side on md+, stacked on mobile */}
        <div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12 lg:gap-16">
          {/* Logo — the hero element */}
          <div className="shrink-0 drop-shadow-[0_0_56px_rgba(224,74,31,0.40)]">
            <Image
              src="/dragons-logo.png"
              alt="Glens Falls Dragons logo"
              width={320}
              height={320}
              priority
              className="h-48 w-auto object-contain md:h-64 lg:h-80"
            />
          </div>

          {/* Wordmark */}
          <h1 className="display leading-[0.88] tracking-punch text-bone">
            <span className="block text-3xl md:text-4xl lg:text-5xl">Glens Falls</span>
            <span className="block text-7xl md:text-8xl lg:text-[108px]">Dragons.</span>
          </h1>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/tickets"
            className="display inline-flex h-12 items-center rounded-sm bg-ember px-8 text-base tracking-huge text-bone transition-colors hover:bg-ember-deep"
          >
            Get Tickets
          </Link>
          <Link
            href="/schedule"
            className="display inline-flex h-12 items-center rounded-sm border border-bone/25 px-8 text-base tracking-huge text-bone transition-colors hover:border-bone/50 hover:bg-bone/5"
          >
            See Schedule
          </Link>
        </div>
      </div>
    </section>
  );
}
