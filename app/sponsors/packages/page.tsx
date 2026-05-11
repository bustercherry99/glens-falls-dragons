"use client";

import { useMemo, useState, useRef } from "react";
import Link from "next/link";

// NOTE on metadata: this is a client component (interactive cart + file upload),
// so page-level `metadata` export lives in a parent or layout if needed.
// Title/description fall back to the site default until a sponsors/packages/layout.tsx is added.

type Pkg = {
  id: string;
  tier: "Starter" | "Core" | "Premium";
  name: string;
  price: number;
  priceNote: string;
  bullets: string[];
  featured?: boolean;
};

const packages: Pkg[] = [
  // Starter
  {
    id: "pocket-schedule",
    tier: "Starter",
    name: "Pocket Schedule Sponsor",
    price: 299,
    priceNote: "Full season",
    bullets: [
      "Your logo on every printed pocket schedule",
      "Distributed across the Glens Falls / Adirondack region",
      "Logo on team website schedule page",
      "Social media thank-you post"
    ]
  },
  {
    id: "concourse-sign",
    tier: "Starter",
    name: "Concourse Sign",
    price: 499,
    priceNote: "Full season",
    bullets: [
      "Single concourse sign (printed by Dragons)",
      "Seen by every fan entering and exiting East Field",
      "Logo on website sponsor page"
    ]
  },
  {
    id: "between-innings",
    tier: "Starter",
    name: "Between-Innings Spot",
    price: 799,
    priceNote: "Full season",
    bullets: [
      "PA announcer reads your :15 ad every home game",
      "Logo on scoreboard during your spot",
      "Logo on website sponsor page"
    ]
  },

  // Core
  {
    id: "fence-sign-8x16",
    tier: "Core",
    name: "Fence Sign — 8' x 16'",
    price: 1200,
    priceNote: "Full season + sign production",
    bullets: [
      "Outfield fence sign at East Field",
      "Sign production included",
      "Visible all 25+ home games",
      "Logo on website sponsor page",
      "Social shout-out"
    ]
  },
  {
    id: "fence-sign-combo",
    tier: "Core",
    name: "Fence Sign Combo — 16' x 32'",
    price: 2200,
    priceNote: "Full season + sign production",
    featured: true,
    bullets: [
      "Double-size outfield fence sign",
      "Sign production included",
      "Premium fence placement",
      "Logo on website sponsor page",
      "Two social media posts",
      "PA announcer recognition each game"
    ]
  },
  {
    id: "concourse-sign-combo",
    tier: "Core",
    name: "Concourse Sign Combo",
    price: 899,
    priceNote: "Full season",
    bullets: [
      "Two premium concourse signs",
      "High-traffic placement",
      "Logo on website sponsor page",
      "Social shout-out"
    ]
  },

  // Premium
  {
    id: "video-board",
    tier: "Premium",
    name: "Video Board Advertising",
    price: 1500,
    priceNote: "Full season rotation",
    bullets: [
      "Digital ad on the Dix Avenue video board",
      "Rotates between innings, every home game",
      "Provide your own creative or we'll design it"
    ]
  },
  {
    id: "video-board-combo",
    tier: "Premium",
    name: "Video Board Combo",
    price: 2499,
    priceNote: "Full season",
    bullets: [
      "Video board ad + 8'x16' fence sign",
      "Sign production included",
      "Both digital and physical presence",
      "Social media shout-outs"
    ]
  },
  {
    id: "game-night-sponsor",
    tier: "Premium",
    name: "Game Night Sponsor",
    price: 1500,
    priceNote: "Single home game",
    featured: true,
    bullets: [
      "\"Tonight's game brought to you by [your business]\"",
      "PA recognition between every inning",
      "Video board feature",
      "First-pitch opportunity",
      "Social media coverage for the night"
    ]
  },
  {
    id: "program-combo",
    tier: "Premium",
    name: "Game Day Program Combo",
    price: 1100,
    priceNote: "Full season",
    bullets: [
      "Full-page ad in season program/scorebook",
      "Logo on every printed game-day insert",
      "Logo on website sponsor page"
    ]
  },
  {
    id: "event-table",
    tier: "Premium",
    name: "Company Event Table",
    price: 350,
    priceNote: "Single home game",
    bullets: [
      "10'x10' table on the concourse at a Dragons home game",
      "Hand out samples, collect leads, run a promo",
      "PA announcement that night"
    ]
  }
];

const tiers: { name: Pkg["tier"]; subtitle: string }[] = [
  { name: "Starter", subtitle: "Get your name on the field" },
  { name: "Core", subtitle: "The classic outfield fence sign" },
  { name: "Premium", subtitle: "Own the night" }
];

type CartItem = { id: string; name: string; price: number };

export default function SponsorPackagesPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [logoName, setLogoName] = useState<string | null>(null);
  const checkoutRef = useRef<HTMLDivElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const total = useMemo(() => cart.reduce((s, i) => s + i.price, 0), [cart]);

  function add(p: Pkg) {
    setCart((c) => [...c, { id: p.id, name: p.name, price: p.price }]);
    setTimeout(() => checkoutRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  }
  function remove(idx: number) {
    setCart((c) => c.filter((_, i) => i !== idx));
  }

  function onCardInput(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    e.target.value = v.match(/.{1,4}/g)?.join(" ").substr(0, 19) || "";
  }
  function onExpInput(e: React.ChangeEvent<HTMLInputElement>) {
    let v = e.target.value.replace(/\D/g, "");
    if (v.length >= 3) v = v.substr(0, 2) + "/" + v.substr(2, 2);
    e.target.value = v;
  }

  function submit(e: React.MouseEvent) {
    e.preventDefault();
    const summary = cart.map((i) => `• ${i.name} — $${i.price.toLocaleString()}`).join("\n");
    alert(
      "ORDER PLACEHOLDER\n\n" +
        summary +
        "\n\nTOTAL: $" +
        total.toLocaleString() +
        "\nLOGO: " +
        (logoName ?? "(no logo uploaded)") +
        "\n\nWire to Stripe (payment) + Formspree/Basin (logo + order details) before going live."
    );
  }

  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">2026 Season · Sponsorship Packages</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">
        Sponsor the <span className="text-scale">Dragons</span>.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Pick your package, upload your logo, and check out. 25+ home games. 30,000+ fans. One summer at East Field.
      </p>
      <p className="mt-3 text-sm text-bone-muted">
        Looking for the sponsor wall? <Link href="/sponsors" className="text-ember hover:underline">Meet our 2026 partners.</Link>
      </p>

      {tiers.map((t) => {
        const items = packages.filter((p) => p.tier === t.name);
        return (
          <section key={t.name} className="mt-16">
            <div className="flex items-baseline gap-4">
              <span className="display text-2xl tracking-huge text-bone">{t.name.toUpperCase()}</span>
              <span className="h-px flex-1 self-center bg-ink-line" />
              <span className="font-mono text-[11px] uppercase tracking-huge text-bone-muted">{t.subtitle}</span>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-sm border bg-ink-soft p-6 ${
                    p.featured ? "border-ember" : "border-ink-line"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-sm bg-ember px-3 py-1 font-mono text-[10px] uppercase tracking-huge text-bone">
                      Most Popular
                    </span>
                  )}
                  <h3 className="display text-xl tracking-punch text-bone">{p.name}</h3>
                  <div className="mt-3 text-4xl font-bold text-bone">${p.price.toLocaleString()}</div>
                  <div className="mt-1 text-xs uppercase tracking-huge text-bone-muted">{p.priceNote}</div>
                  <ul className="mt-5 flex-1 space-y-2 text-sm text-bone-muted">
                    {p.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-ember">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => add(p)}
                    className={`display mt-6 inline-flex h-11 items-center justify-center rounded-sm px-4 text-sm tracking-huge text-bone transition-colors ${
                      p.featured ? "bg-ember hover:bg-ember-deep" : "bg-scale hover:bg-ember-deep"
                    }`}
                  >
                    Add to Order
                  </button>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* CHECKOUT */}
      <section ref={checkoutRef} id="checkout" className="mt-20 rounded-sm border border-ink-line bg-ink-soft p-6 md:p-10">
        <h2 className="display text-4xl tracking-punch">Your Order</h2>
        <p className="mt-2 text-bone-muted">
          Review your packages, enter your business info, upload your logo, and pay.
        </p>

        <div className="mt-6 rounded-sm border border-dashed border-ember/40 bg-ember/5 p-4 text-sm text-bone-muted">
          <strong className="text-ember">Setup note (remove before going live):</strong> Card fields and logo upload are working UI but
          not yet wired to a processor. Wire payment to Stripe Elements; route the form (including logo file) to Formspree or a small
          backend that emails the team the order + logo when payment succeeds.
        </div>

        {/* Cart */}
        <div className="mt-6 rounded-sm border border-ink-line bg-ink p-4">
          {cart.length === 0 ? (
            <p className="py-3 text-center text-sm text-bone-muted">
              No packages added yet. Pick one above and click &ldquo;Add to Order.&rdquo;
            </p>
          ) : (
            <>
              {cart.map((it, i) => (
                <div key={i} className="flex items-center justify-between border-b border-ink-line py-3 last:border-b-0">
                  <span className="text-sm text-bone">{it.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-bone">${it.price.toLocaleString()}</span>
                    <button
                      onClick={() => remove(i)}
                      aria-label={`Remove ${it.name}`}
                      className="text-ember hover:text-ember-warm"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
              <div className="mt-3 flex items-center justify-between border-t-2 border-ember pt-3">
                <span className="display text-lg tracking-huge text-bone">Total</span>
                <span className="display text-lg tracking-huge text-bone">${total.toLocaleString()}</span>
              </div>
            </>
          )}
        </div>

        {/* Business Info */}
        <SectionTitle>Business Information</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Business Name" name="business_name" />
          <Field label="Contact Name" name="contact_name" />
          <Field label="Email" name="email" type="email" />
          <Field label="Phone" name="phone" type="tel" />
        </div>

        {/* Logo */}
        <SectionTitle>Upload Your Logo</SectionTitle>
        <label
          className={`flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed p-8 text-center transition-colors ${
            logoName ? "border-ember bg-ember/5" : "border-ink-line bg-ink hover:border-ember hover:bg-ink-soft"
          }`}
        >
          <div className={`mb-2 text-3xl ${logoName ? "text-ember" : "text-bone-muted"}`}>⬆</div>
          <div className="text-sm font-semibold text-bone">
            {logoName ? `${logoName}  ✓` : "Click to upload your logo"}
          </div>
          <div className="mt-1 text-xs text-bone-muted">PNG, JPG, or SVG · High-res preferred · Up to 10MB</div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setLogoName(f ? f.name : null);
            }}
          />
        </label>

        {/* Billing */}
        <SectionTitle>Billing Address</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Street Address" name="address" full />
          <Field label="City" name="city" />
          <Field label="State" name="state" defaultValue="NY" />
          <Field label="ZIP" name="zip" />
        </div>

        {/* Payment */}
        <SectionTitle>Payment</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Cardholder Name" name="card_name" full autoComplete="cc-name" />
          <div className="sm:col-span-2">
            <FieldLabel>Card Number</FieldLabel>
            <input
              type="text"
              name="card_number"
              placeholder="1234 5678 9012 3456"
              autoComplete="cc-number"
              maxLength={19}
              onChange={onCardInput}
              className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3 text-bone"
            />
          </div>
          <div>
            <FieldLabel>Expiration (MM/YY)</FieldLabel>
            <input
              type="text"
              name="card_exp"
              placeholder="MM/YY"
              autoComplete="cc-exp"
              maxLength={5}
              onChange={onExpInput}
              className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3 text-bone"
            />
          </div>
          <div>
            <FieldLabel>CVV</FieldLabel>
            <input
              type="text"
              name="card_cvv"
              placeholder="123"
              autoComplete="cc-csc"
              maxLength={4}
              className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3 text-bone"
            />
          </div>
        </div>

        <button
          disabled={cart.length === 0}
          onClick={submit}
          className="display mt-8 inline-flex h-12 w-full items-center justify-center rounded-sm bg-ember px-6 text-sm tracking-huge text-bone transition-colors hover:bg-ember-deep disabled:cursor-not-allowed disabled:bg-ink-line disabled:text-bone-muted"
        >
          Submit Order
        </button>
        <p className="mt-3 text-center text-xs text-bone-muted">
          Payment processed by Stripe once wired up. Card details are never stored on the Dragons website.
        </p>
      </section>

      <p className="mt-12 text-sm text-bone-muted">
        Questions? <Link href="/contact" className="text-ember hover:underline">Contact the front office</Link> or call (518) 746-4121.
      </p>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 mb-4 border-b-2 border-ember pb-2">
      <span className="display text-sm tracking-huge text-ember">{children}</span>
    </div>
  );
}
function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-xs uppercase tracking-huge text-bone-muted">{children}</span>;
}
function Field({
  label,
  name,
  type = "text",
  defaultValue,
  full,
  autoComplete
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  full?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        className="mt-1 h-11 w-full rounded-sm border border-ink-line bg-ink px-3 text-bone"
      />
    </label>
  );
}
