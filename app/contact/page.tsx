import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the Glens Falls Dragons front office."
};

export default function ContactPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">Front Office</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Contact</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Tickets, media, sponsorships, group outings, or just a question. We pick up.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-sm border border-ink-line bg-ink-soft p-6">
          <h2 className="display text-2xl tracking-punch">General</h2>
          <p className="mt-2 text-bone-muted">info@glensfallsdragons.com</p>
          <p className="mt-1 text-bone-muted">(518) 555-0100</p>
        </div>
        <div className="rounded-sm border border-ink-line bg-ink-soft p-6">
          <h2 className="display text-2xl tracking-punch">Sponsorships &amp; Group Sales</h2>
          <p className="mt-2 text-bone-muted">sales@glensfallsdragons.com</p>
        </div>
        <div className="rounded-sm border border-ink-line bg-ink-soft p-6">
          <h2 className="display text-2xl tracking-punch">Media &amp; Press</h2>
          <p className="mt-2 text-bone-muted">media@glensfallsdragons.com</p>
        </div>
        <div className="rounded-sm border border-ink-line bg-ink-soft p-6">
          <h2 className="display text-2xl tracking-punch">East Field</h2>
          <p className="mt-2 text-bone-muted">East Field · Glens Falls, NY 12801</p>
        </div>
      </div>
    </div>
  );
}
