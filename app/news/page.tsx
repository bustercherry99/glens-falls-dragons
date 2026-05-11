import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Media",
  description: "Game recaps, photo galleries, highlight videos, press releases."
};

// NEWS / MEDIA — Game recaps, photo galleries, highlight videos, press releases.
//
// v0 prompt target: "Magazine-style news grid. Featured story big-left, 4 smaller tiles right.
// Filter chips: Recaps / Photos / Video / Press."
//
// Data source: Sanity `newsPost` sorted by publishedAt desc.
export default function NewsPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">From the Dugout</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">News &amp; Media</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Recaps, galleries, highlights. Everything that happened, in case you weren&apos;t there.
      </p>

      {/* TODO: v0 — news grid. */}
      <div className="mt-12 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
        News grid pending — will render from Sanity `newsPost` documents.
      </div>
    </div>
  );
}
