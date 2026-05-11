import Link from "next/link";

// HOME — SPONSOR LOGO BAND
// Renders 6 most-prominent sponsors as a clickable logo strip on dark.
// Eventually pulled from Sanity `sponsor` documents; hardcoded for v1 launch.
const sponsors = [
  { name: "Hannaford",                file: "/sponsors/hannaford-stores.png",    href: "https://www.hannaford.com" },
  { name: "Hudson Headwaters",        file: "/sponsors/hudson-headwaters.png",   href: "https://www.hhhn.org" },
  { name: "Lia Nissan of Glens Falls", file: "/sponsors/lia-nissan-glens-falls.png", href: "https://www.lianissangf.com" },
  { name: "Cooper's Cave FCU",        file: "/sponsors/ccfcu.png",               href: "https://cooperscavefcu.com" },
  { name: "Crisafulli Bros",          file: "/sponsors/crisafulli-bros.png",     href: "https://www.crisbro.com" },
  { name: "CWI",                      file: "/sponsors/cwi.png",                 href: "https://www.cwiweb.org" }
] as const;

export function SponsorBand() {
  return (
    <section aria-labelledby="sponsors-heading" className="border-y border-ink-line bg-ink">
      <div className="container py-12">
        <div className="flex items-center justify-between">
          <h2 id="sponsors-heading" className="text-xs uppercase tracking-huge text-bone-muted">
            Powered by the North Country
          </h2>
          <Link href="/sponsors" className="text-xs uppercase tracking-huge text-bone-muted hover:text-ember">
            Become a Sponsor →
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {sponsors.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`Visit ${s.name}`}
                className="group relative flex h-20 items-center justify-center rounded-sm bg-white px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(224,74,31,0.45)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.file}
                  alt={s.name}
                  className="max-h-full max-w-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-1 font-mono text-[10px] text-ember opacity-0 transition-opacity group-hover:opacity-100"
                >
                  ↗
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
