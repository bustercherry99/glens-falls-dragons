// Thin strip of PGCBL league team marks at the very top of the site —
// same move the Savannah Bananas use for their Banana Ball family of teams.
// Sits above SiteNav, non-sticky. External links open in a new tab.
//
// Logos are hosted locally at /public/league/*.png (256x256, RGBA, touched
// up from each team's own site or FB profile). Replace the file at the same
// path to swap any team's mark — the component picks it up automatically.

type LeagueTeam = {
  name: string;
  href: string;
  logo: string;
  division: "East" | "West";
  current?: boolean;
};

const PGCBL_TEAMS: LeagueTeam[] = [
  // East — Dragons first so Dragons fans see their mark immediately.
  {
    name: "Glens Falls Dragons",
    href: "/",
    logo: "/league/glens-falls-dragons.png",
    division: "East",
    current: true
  },
  {
    name: "Albany Dutchmen",
    // albanydutchmen.com is currently dead; link to the league team page.
    href: "https://pgcbl.com/sports/bsb/2025-26/teams/albany",
    logo: "/league/albany-dutchmen.png",
    division: "East"
  },
  {
    name: "Amsterdam Mohawks",
    href: "https://amsterdammohawks.com/",
    logo: "/league/amsterdam-mohawks.png",
    division: "East"
  },
  {
    name: "Boonville Lumberjacks",
    // Their .com site has an SSL issue; FB page is the reliable entry point.
    href: "https://www.facebook.com/BoonvilleBaseball/",
    logo: "/league/boonville-lumberjacks.png",
    division: "East"
  },
  {
    name: "Mohawk Valley DiamondDawgs",
    href: "https://mvdiamonddawgs.com/",
    logo: "/league/mohawk-valley-diamonddawgs.png",
    division: "East"
  },
  {
    name: "Oneonta Outlaws",
    href: "https://www.oneontaoutlaws.com/",
    logo: "/league/oneonta-outlaws.png",
    division: "East"
  },
  {
    name: "Saugerties Stallions",
    href: "https://saugertiesstallions.com/",
    logo: "/league/saugerties-stallions.png",
    division: "East"
  },
  {
    name: "Utica Blue Sox",
    href: "https://www.uticabluesox.net/",
    logo: "/league/utica-blue-sox.png",
    division: "East"
  },
  {
    name: "Watertown Rapids",
    href: "https://www.watertownrapids.com/",
    logo: "/league/watertown-rapids.png",
    division: "East"
  },
  // West
  {
    name: "Auburn Doubledays",
    href: "https://www.auburndoubledays.com/",
    logo: "/league/auburn-doubledays.png",
    division: "West"
  },
  {
    name: "Batavia Muckdogs",
    href: "https://www.canusamuckdogs.com/",
    logo: "/league/batavia-muckdogs.png",
    division: "West"
  },
  {
    name: "Elmira Pioneers",
    href: "https://www.theelmirapioneers.com/",
    logo: "/league/elmira-pioneers.png",
    division: "West"
  },
  {
    name: "Geneva Red Wings",
    href: "https://www.genevaredwings.com/",
    logo: "/league/geneva-red-wings.png",
    division: "West"
  },
  {
    name: "Jamestown Tarp Skunks",
    href: "https://www.jamestowntarpskunks.com/",
    logo: "/league/jamestown-tarp-skunks.png",
    division: "West"
  },
  {
    name: "Newark Pilots",
    href: "https://www.newarkpilots.com/",
    logo: "/league/newark-pilots.png",
    division: "West"
  },
  {
    name: "Niagara Falls Americans",
    href: "https://www.niagarafallsamericans.com/",
    logo: "/league/niagara-falls-americans.png",
    division: "West"
  },
  {
    name: "Niagara Ironbacks",
    href: "https://ironbacks.ca/",
    logo: "/league/niagara-ironbacks.png",
    division: "West"
  },
  {
    name: "Olean Oilers",
    href: "https://www.oleanoilers.com/",
    logo: "/league/olean-oilers.png",
    division: "West"
  }
];

export function LeagueStrip() {
  return (
    <div
      role="navigation"
      aria-label="Perfect Game Collegiate Baseball League teams"
      className="w-full border-b border-ink-line bg-ink-soft"
    >
      <div className="container flex items-center gap-4 py-2">
        <a
          href="https://pgcbl.com"
          target="_blank"
          rel="noopener noreferrer"
          className="display hidden shrink-0 text-[11px] uppercase tracking-huge text-bone-muted transition-colors hover:text-bone sm:block"
          aria-label="Perfect Game Collegiate Baseball League"
        >
          PGCBL
        </a>

        <ul
          className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PGCBL_TEAMS.map((team) => {
            const isExternal = team.href.startsWith("http");
            return (
              <li key={team.name} className="shrink-0">
                <a
                  href={team.href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  title={team.name}
                  aria-label={
                    team.current
                      ? `${team.name} (current site)`
                      : team.name
                  }
                  className={[
                    "relative flex h-8 w-8 items-center justify-center transition-opacity duration-150",
                    team.current
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  ].join(" ")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={team.logo}
                    alt={`${team.name} logo`}
                    loading="lazy"
                    decoding="async"
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                  {team.current ? (
                    <span
                      aria-hidden
                      className="absolute -bottom-2 left-1/2 h-[2px] w-5 -translate-x-1/2 bg-ember"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
