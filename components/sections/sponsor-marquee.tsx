// HOME — TOP SPONSOR MARQUEE
// Continuous horizontal scroll of every sponsor logo, sits above the hero so
// fans see the partner wall the second the page loads. Pure CSS animation,
// no JS. List is duplicated inline so the loop wraps seamlessly.
const sponsors = [
  { name: "Albany Med",                  file: "/sponsors/albany-med.svg",             href: "https://www.albanymed.org" },
  { name: "Better Than New Painting",    file: "/sponsors/better-than-new-painting.png", href: "#" },
  { name: "Black Velvet Paving",         file: "/sponsors/black-velvet-paving.png",    href: "https://blackvelvetpaving.com" },
  { name: "Cooper's Cave Ale",           file: "/sponsors/coopers-cave-ale.svg",       href: "https://www.cooperscaveale.com" },
  { name: "Cooper's Cave FCU",           file: "/sponsors/ccfcu.png",                  href: "https://cooperscavefcu.com" },
  { name: "Crisafulli Bros",             file: "/sponsors/crisafulli-bros.png",        href: "https://www.crisbro.com" },
  { name: "Curtis Lumber",               file: "/sponsors/curtis-lumber.png",          href: "https://www.curtislumber.com" },
  { name: "CWI",                         file: "/sponsors/cwi.png",                    href: "https://www.cwiweb.org" },
  { name: "Della Auto Group",            file: "/sponsors/della-auto-group.png",       href: "https://www.dellaautogroup.com" },
  { name: "Great Meadow FCU",            file: "/sponsors/great-meadow-fcu.jpg",       href: "https://www.greatmeadowfcu.org" },
  { name: "Groundhogs Lawn Care",        file: "/sponsors/groundhogs-lawn-care.png",   href: "https://gogroundhogs.com" },
  { name: "Hannaford",                   file: "/sponsors/hannaford-stores.png",       href: "https://www.hannaford.com" },
  { name: "Hudson Headwaters",           file: "/sponsors/hudson-headwaters.png",      href: "https://www.hhhn.org" },
  { name: "Lia Nissan of Glens Falls",   file: "/sponsors/lia-nissan-glens-falls.png", href: "https://www.lianissangf.com" },
  { name: "Miller Industrial",           file: "/sponsors/miller-mechanical.png",      href: "https://millermfg.com" },
  { name: "NY Army National Guard",      file: "/sponsors/ny-army-national-guard.svg", href: "https://dmna.ny.gov" },
  { name: "O'Brien Insurance",           file: "/sponsors/obrien-insurance.png",       href: "https://www.obrienagency.com" },
  { name: "Otto Cars of Greenwich",      file: "/sponsors/otto-cars-greenwich.png",    href: "https://www.ottocars.com" },
  { name: "Queensbury Hotel",            file: "/sponsors/queensbury-hotel.png",       href: "https://www.queensburyhotel.com" },
  { name: "WWAARC",                      file: "/sponsors/wwaarc.png",                 href: "https://www.wwaarc.org" }
] as const;

export function SponsorMarquee() {
  // Duplicate the list so the keyframe -50% translation wraps without a visible jump.
  const loop = [...sponsors, ...sponsors];

  return (
    <section
      aria-label="Sponsors"
      className="relative overflow-hidden border-b border-ink-line bg-ink"
    >
      <div className="container flex items-center gap-4 pt-3 pb-1">
        <span className="text-[10px] font-mono uppercase tracking-huge text-ember">
          ■ Powered by
        </span>
        <span className="h-px flex-1 bg-ink-line" />
        <a
          href="/sponsors"
          className="text-[10px] font-mono uppercase tracking-huge text-bone-muted hover:text-ember"
        >
          See All Sponsors →
        </a>
      </div>

      {/* Marquee track */}
      <div className="group relative">
        {/* Edge fades so logos enter/exit gracefully */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent"
        />

        <div className="dragons-marquee-track flex w-max items-center gap-3 py-4">
          {loop.map((s, i) => (
            <a
              key={`${s.name}-${i}`}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`Visit ${s.name}`}
              className="flex h-16 w-44 shrink-0 items-center justify-center rounded-sm bg-white px-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.file}
                alt={s.name}
                className="max-h-full max-w-full object-contain"
              />
            </a>
          ))}
        </div>
      </div>

      {/* CSS for the infinite scroll lives here so the component is self-contained.
          50% translation works because we duplicated the list above. */}
      <style>{`
        @keyframes dragons-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .dragons-marquee-track {
          animation: dragons-marquee 45s linear infinite;
          will-change: transform;
        }
        .group:hover .dragons-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .dragons-marquee-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
