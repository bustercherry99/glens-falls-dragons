import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The League",
  description: "All 16 PGCBL teams across both divisions. Click any team to visit their official website."
};

// LEAGUE / TEAMS — every PGCBL team grouped by division, each team links to their own site.
// Source: standalone preview dragons-teams.html (2026 PGCBL alignment).
type Team = {
  name: string;        // "Mohawks"
  city: string;        // "Amsterdam, NY"
  full: string;        // "Amsterdam Mohawks"
  logo: string;        // path under /public
  href: string;        // team's website
  isHome?: boolean;    // true for Glens Falls Dragons (visual accent)
};

const east: Team[] = [
  { name: "Mohawks",       city: "Amsterdam, NY",     full: "Amsterdam Mohawks",            logo: "/league/amsterdam-mohawks.png",          href: "https://www.amsterdammohawks.com" },
  { name: "Lumberjacks",   city: "Boonville, NY",     full: "Boonville Lumberjacks",        logo: "/league/boonville-lumberjacks.png",      href: "https://www.boonvillelumberjacks.com" },
  { name: "Dragons",       city: "Glens Falls, NY",   full: "Glens Falls Dragons",          logo: "/league/glens-falls-dragons.png",        href: "https://www.glensfallsdragons.com",  isHome: true },
  { name: "DiamondDawgs",  city: "Mohawk Valley, NY", full: "Mohawk Valley DiamondDawgs",   logo: "/league/mohawk-valley-diamondawgs.png",  href: "https://www.mvdiamondawgs.com" },
  { name: "Outlaws",       city: "Oneonta, NY",       full: "Oneonta Outlaws",              logo: "/league/oneonta-outlaws.png",            href: "https://www.oneontaoutlaws.com" },
  { name: "Stallions",     city: "Saugerties, NY",    full: "Saugerties Stallions",         logo: "/league/saugerties-stallions.png",       href: "https://www.saugertiesstallions.com" },
  { name: "Blue Sox",      city: "Utica, NY",         full: "Utica Blue Sox",               logo: "/league/utica-blue-sox.png",             href: "https://www.uticabluesox.com" }
];

const west: Team[] = [
  { name: "Doubledays",    city: "Auburn, NY",        full: "Auburn Doubledays",            logo: "/league/auburn-doubledays.png",          href: "https://www.auburnbaseballclub.com" },
  { name: "Muckdogs",      city: "Batavia, NY",       full: "Batavia Muckdogs",             logo: "/league/batavia-muckdogs.png",           href: "https://www.bataviamuckdogs.com" },
  { name: "Pioneers",      city: "Elmira, NY",        full: "Elmira Pioneers",              logo: "/league/elmira-pioneers.png",            href: "https://www.elmirapioneerbaseball.com" },
  { name: "Red Wings",     city: "Geneva, NY",        full: "Geneva Red Wings",             logo: "/league/geneva-red-wings.png",           href: "https://www.genevarwbaseball.com" },
  { name: "Tarp Skunks",   city: "Jamestown, NY",     full: "Jamestown Tarp Skunks",        logo: "/league/jamestown-tarp-skunks.png",      href: "https://www.jamestowntarpskunks.com" },
  { name: "Pilots",        city: "Newark, NY",        full: "Newark Pilots",                logo: "/league/newark-pilots.png",              href: "https://www.newarkpilots.com" },
  { name: "Americans",     city: "Niagara Falls, NY", full: "Niagara Falls Americans",      logo: "/league/niagara-falls-americans.png",    href: "https://www.niagarafallsamericans.com" },
  { name: "Ironbacks",     city: "Niagara, NY",       full: "Niagara Ironbacks",            logo: "/league/niagara-ironbacks.png",          href: "https://www.niagaraironbacks.com" },
  { name: "Oilers",        city: "Olean, NY",         full: "Olean Oilers",                 logo: "/league/olean-oilers.png",               href: "https://www.oleanoilers.com" }
];

function TeamCard({ t }: { t: Team }) {
  return (
    <a
      href={t.href}
      target="_blank"
      rel="noopener noreferrer"
      title={`Visit ${t.full}`}
      className={`group relative flex flex-col items-center gap-4 rounded-sm border bg-ink-soft p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(224,74,31,0.45)] ${
        t.isHome ? "border-ember/60 bg-ember/[0.06]" : "border-ink-line hover:border-ember/40"
      }`}
    >
      <div className="flex h-24 w-full items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={t.logo}
          alt={t.full}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="text-center">
        <p className="display text-xl leading-tight tracking-punch text-bone">{t.name}</p>
        <p className="mt-1 text-xs uppercase tracking-huge text-bone-muted">{t.city}</p>
      </div>
      <span className="text-[10px] font-mono uppercase tracking-huge text-ember opacity-0 transition-opacity group-hover:opacity-100">
        Visit Site ↗
      </span>
    </a>
  );
}

function DivisionHeader({ name, count }: { name: string; count: number }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-ink-line pb-3">
      <span className="display text-3xl tracking-punch text-ember">{name}</span>
      <span className="font-mono text-[11px] uppercase tracking-huge text-bone-muted">
        {count} Teams
      </span>
      <span className="h-px flex-1 self-center bg-ink-line" />
    </div>
  );
}

export default function LeaguePage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">PGCBL · 2026 Season</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">
        The League
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        All 16 teams across both divisions of the Perfect Game Collegiate Baseball League. Click any team to visit their official website.
      </p>

      {/* EAST */}
      <section className="mt-16">
        <DivisionHeader name="EAST DIVISION" count={east.length} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {east.map((t) => (
            <TeamCard key={t.full} t={t} />
          ))}
        </div>
      </section>

      {/* WEST */}
      <section className="mt-20">
        <DivisionHeader name="WEST DIVISION" count={west.length} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {west.map((t) => (
            <TeamCard key={t.full} t={t} />
          ))}
        </div>
      </section>

      <p className="mt-16 text-xs uppercase tracking-huge text-bone-muted">
        Source · <a href="https://www.pgcbl.com" target="_blank" rel="noopener noreferrer" className="hover:text-ember">PGCBL official</a>
      </p>
    </div>
  );
}
