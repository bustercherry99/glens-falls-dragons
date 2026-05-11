import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Meet the partners that make Dragons summers possible — and join them."
};

// Sponsor wall — grouped by category, alphabetized within each group.
// v1 launch uses hardcoded data; will move to Sanity `sponsor` docs later.
type Sponsor = {
  name: string;
  file: string;     // path under /public
  href: string;     // sponsor's website
  category: Category;
};

type Category =
  | "Auto"
  | "Banking & Insurance"
  | "Community"
  | "Grocery"
  | "Healthcare"
  | "Home & Construction"
  | "Hospitality";

const sponsors: Sponsor[] = [
  // Auto
  { name: "Della Auto Group",                    file: "/sponsors/della-auto-group.png",       href: "https://www.dellaautogroup.com", category: "Auto" },
  { name: "Lia Nissan of Glens Falls",           file: "/sponsors/lia-nissan-glens-falls.png", href: "https://www.lianissangf.com",    category: "Auto" },
  { name: "Otto Cars of Greenwich",              file: "/sponsors/otto-cars-greenwich.png",    href: "https://www.ottocars.com",       category: "Auto" },

  // Banking & Insurance
  { name: "Cooper's Cave Federal Credit Union",  file: "/sponsors/ccfcu.png",                  href: "https://cooperscavefcu.com",     category: "Banking & Insurance" },
  { name: "Great Meadow Federal Credit Union",   file: "/sponsors/great-meadow-fcu.jpg",       href: "https://www.greatmeadowfcu.org", category: "Banking & Insurance" },
  { name: "O'Brien Insurance Agency",            file: "/sponsors/obrien-insurance.png",       href: "https://www.obrienagency.com",   category: "Banking & Insurance" },

  // Community
  { name: "Community, Work & Independence",      file: "/sponsors/cwi.png",                    href: "https://www.cwiweb.org",         category: "Community" },
  { name: "NY Army National Guard",              file: "/sponsors/ny-army-national-guard.svg", href: "https://dmna.ny.gov",            category: "Community" },
  { name: "WWAARC",                              file: "/sponsors/wwaarc.png",                 href: "https://www.wwaarc.org",         category: "Community" },

  // Grocery
  { name: "Hannaford",                           file: "/sponsors/hannaford-stores.png",       href: "https://www.hannaford.com",      category: "Grocery" },

  // Healthcare
  { name: "Albany Med",                          file: "/sponsors/albany-med.svg",             href: "https://www.albanymed.org",      category: "Healthcare" },
  { name: "Hudson Headwaters Health Network",    file: "/sponsors/hudson-headwaters.png",      href: "https://www.hhhn.org",           category: "Healthcare" },

  // Home & Construction
  { name: "Better Than New Painting",            file: "/sponsors/better-than-new-painting.png", href: "#",                            category: "Home & Construction" },
  { name: "Black Velvet Paving",                 file: "/sponsors/black-velvet-paving.png",    href: "https://blackvelvetpaving.com",  category: "Home & Construction" },
  { name: "Crisafulli Bros Plumbing & Heating",  file: "/sponsors/crisafulli-bros.png",        href: "https://www.crisbro.com",        category: "Home & Construction" },
  { name: "Curtis Lumber",                       file: "/sponsors/curtis-lumber.png",          href: "https://www.curtislumber.com",   category: "Home & Construction" },
  { name: "Groundhogs Lawn Care",                file: "/sponsors/groundhogs-lawn-care.png",   href: "https://gogroundhogs.com",       category: "Home & Construction" },
  { name: "Miller Industrial Manufacturing",     file: "/sponsors/miller-mechanical.png",      href: "https://millermfg.com",          category: "Home & Construction" },

  // Hospitality
  { name: "Cooper's Cave Ale Company",           file: "/sponsors/coopers-cave-ale.svg",       href: "https://www.cooperscaveale.com", category: "Hospitality" },
  { name: "The Queensbury Hotel",                file: "/sponsors/queensbury-hotel.png",       href: "https://www.queensburyhotel.com", category: "Hospitality" }
];

// Category order — alphabetical for predictability.
const categoryOrder: Category[] = [
  "Auto",
  "Banking & Insurance",
  "Community",
  "Grocery",
  "Healthcare",
  "Home & Construction",
  "Hospitality"
];

function SponsorTile({ s }: { s: Sponsor }) {
  return (
    <a
      href={s.href}
      target="_blank"
      rel="noopener noreferrer"
      title={`Visit ${s.name}`}
      className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-md bg-white p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_rgba(224,74,31,0.45)]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={s.file}
        alt={s.name}
        className="max-h-full max-w-full object-contain"
      />
      <span
        aria-hidden="true"
        className="absolute right-2 top-1 font-mono text-xs text-ember opacity-0 transition-opacity group-hover:opacity-100"
      >
        ↗
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-ember transition-transform duration-300 group-hover:scale-x-100"
      />
    </a>
  );
}

function CategoryBar({ name, count }: { name: string; count: number }) {
  return (
    <div className="mt-16 flex items-baseline gap-4">
      <span className="display text-2xl tracking-huge text-bone">{name}</span>
      <span className="h-px flex-1 self-center bg-ink-line" />
      <span className="font-mono text-[11px] uppercase tracking-huge text-bone-muted">
        {count} {count === 1 ? "partner" : "partners"}
      </span>
    </div>
  );
}

export default function SponsorsPage() {
  // Alphabetize within each category by sponsor name.
  const byCategory: Record<Category, Sponsor[]> = {
    "Auto": [],
    "Banking & Insurance": [],
    "Community": [],
    "Grocery": [],
    "Healthcare": [],
    "Home & Construction": [],
    "Hospitality": []
  };
  for (const s of sponsors) byCategory[s.category].push(s);
  for (const cat of categoryOrder) {
    byCategory[cat].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">2026 Season · Powered by</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">
        Our <span className="text-scale">Home-Town</span><br />Sponsors
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        The local businesses that make Dragons baseball happen at East Field. Click any logo to visit them.
      </p>

      {categoryOrder.map((cat) => (
        <section key={cat}>
          <CategoryBar name={cat.toUpperCase()} count={byCategory[cat].length} />
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory[cat].map((s) => (
              <SponsorTile key={s.name} s={s} />
            ))}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="mt-20 rounded-sm border border-ink-line border-l-4 border-l-ember bg-ink-soft p-8 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="display text-3xl tracking-punch md:text-4xl">Become a 2026 Sponsor</h3>
            <p className="mt-2 text-bone-muted">
              Your business in front of 30,000+ fans across 24 home games at East Field. Outfield signs, promo-night presenting, radio reads, ballpark pouring rights — pick a package and check out online, or start a custom conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/sponsors/packages"
              className="display inline-flex h-12 items-center rounded-sm bg-ember px-6 text-sm tracking-huge text-bone hover:bg-ember-deep"
            >
              View Packages →
            </Link>
            <Link
              href="#become"
              className="display inline-flex h-12 items-center rounded-sm border border-ink-line bg-ink px-6 text-sm tracking-huge text-bone hover:border-ember"
            >
              Custom Proposal
            </Link>
          </div>
        </div>
      </section>

      {/* Become a Sponsor — form */}
      <section id="become" className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="display text-4xl tracking-punch">Become a Sponsor</h2>
          <p className="mt-3 text-bone-muted">
            Outfield signs. Promo-night presenting. Radio reads. Ballpark pouring rights. Custom packages built around your business.
          </p>
          <p className="mt-4 text-bone-muted">
            Tell us what matters to you and we&apos;ll come back with options that fit.
          </p>
        </div>

        <form
          action="mailto:sales@glensfallsdragons.com"
          method="post"
          encType="text/plain"
          className="space-y-4 rounded-sm border border-ink-line bg-ink-soft p-6"
        >
          <label className="block">
            <span className="text-xs uppercase tracking-huge text-bone-muted">Business</span>
            <input name="business" required className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-huge text-bone-muted">Contact Name</span>
            <input name="name" required className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-huge text-bone-muted">Email</span>
            <input type="email" name="email" required className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-huge text-bone-muted">What are you thinking?</span>
            <textarea name="message" rows={4} className="mt-1 w-full rounded-sm border border-ink-line bg-ink p-3" />
          </label>
          <button
            type="submit"
            className="display inline-flex h-11 items-center rounded-sm bg-ember px-6 text-sm tracking-huge text-bone hover:bg-ember-deep"
          >
            Send Inquiry
          </button>
        </form>
      </section>

      <p className="mt-12 text-sm text-bone-muted">
        Prefer a call? <Link href="/contact" className="text-ember hover:underline">Contact the front office.</Link>
      </p>
    </div>
  );
}
