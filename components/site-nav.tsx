import Link from "next/link";

// Primary nav. Keep labels short. Voice = short, confident, swagger.
// Blueprint order; Tickets is CTA-styled.
const primary = [
  { href: "/schedule", label: "Schedule" },
  { href: "/league", label: "League" },
  { href: "/east-field", label: "East Field" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" }
] as const;

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          aria-label="Glens Falls Dragons — home"
          className="flex items-center gap-3 text-bone hover:text-ember"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/dragons-logo.svg"
            alt=""
            aria-hidden="true"
            className="h-9 w-auto md:h-10"
          />
          <span className="display text-2xl tracking-punch hidden sm:inline">Dragons</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm uppercase tracking-huge text-bone-muted">
            {primary.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/tickets"
          className="display inline-flex h-10 items-center rounded-sm bg-ember px-4 text-sm tracking-huge text-bone transition-colors hover:bg-ember-deep"
        >
          Get Tickets
        </Link>
      </div>
    </header>
  );
}
