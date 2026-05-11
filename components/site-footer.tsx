import Link from "next/link";

// Footer voice: short, flat, no marketing. Facts only.
export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink-line bg-ink-soft">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/dragons-logo.svg"
            alt="Glens Falls Dragons"
            className="h-16 w-auto"
          />
          <p className="display mt-4 text-2xl tracking-punch text-bone">Glens Falls Dragons</p>
          <p className="mt-3 text-sm text-bone-muted">
            Perfect Game Collegiate Baseball League.
            <br />
            East Field · Glens Falls, NY.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-huge text-bone-muted">The Ballpark</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/east-field" className="hover:text-ember">Directions &amp; Parking</Link></li>
            <li><Link href="/tickets" className="hover:text-ember">Tickets</Link></li>
            <li><Link href="/schedule" className="hover:text-ember">Schedule</Link></li>
            <li><Link href="/league" className="hover:text-ember">The League</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-huge text-bone-muted">The Team</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/community#host-family" className="hover:text-ember">Host Families</Link></li>
            <li><Link href="/about" className="hover:text-ember">Front Office</Link></li>
            <li><Link href="/sponsors" className="hover:text-ember">Our Sponsors</Link></li>
            <li><Link href="/sponsors#become" className="hover:text-ember">Become a Sponsor</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-huge text-bone-muted">Follow</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="https://instagram.com/" className="hover:text-ember">Instagram</a></li>
            <li><a href="https://facebook.com/" className="hover:text-ember">Facebook</a></li>
            <li><a href="https://x.com/" className="hover:text-ember">X / Twitter</a></li>
            <li><Link href="/contact" className="hover:text-ember">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="container flex flex-col gap-2 py-6 text-xs text-bone-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Glens Falls Dragons Baseball Club.</p>
          <p>Built in the Adirondacks.</p>
        </div>
      </div>
    </footer>
  );
}
