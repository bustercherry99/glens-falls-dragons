import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description: "Hats, jerseys, tees. Dragons gear year-round."
};

// SHOP — embed Shopify collection. Link to full store.
// Three approaches, easiest first:
//   1. Embed Shopify Buy Button via <script>.
//   2. Use Storefront API via @shopify/hydrogen-react to render custom product cards.
//   3. Headless with cart state — overkill for merch volume we'll see.
// Default: (1) until volume justifies (2).
export default function ShopPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">The Gear</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Shop</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Hats. Jerseys. Tees. Wear the fire.
      </p>

      {/* TODO: swap this in for a Shopify Buy Button collection embed once store is confirmed.
          See: https://help.shopify.com/en/manual/online-sales-channels/buy-button */}
      <div className="mt-12 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
        Shopify collection embed pending — confirm new store vs. existing.
      </div>
    </div>
  );
}
