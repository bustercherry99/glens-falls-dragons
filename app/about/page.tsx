import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Front Office",
  description: "Team history, ownership, staff, internships. The people behind the Dragons."
};

// ABOUT / FRONT OFFICE — team history (Glens Falls Tigers, Sox affiliates — real baseball heritage),
// ownership, staff directory, internships.
export default function AboutPage() {
  return (
    <div className="container py-16 md:py-24">
      <p className="text-xs uppercase tracking-huge text-ember">The Organization</p>
      <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">About</h1>
      <p className="mt-4 max-w-2xl text-lg text-bone-muted">
        Glens Falls has had baseball since before the city had streetlights. The Dragons are the latest chapter.
      </p>

      <section className="mt-16">
        <h2 className="display text-4xl tracking-punch">The History</h2>
        <p className="mt-4 max-w-3xl text-bone-muted">
          Glens Falls Tigers. Glens Falls White Sox. East Field has held minor-league baseball off-and-on since the 1940s.
          The Dragons joined the PGCBL in 2015 and have been swinging wood at East Field ever since.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="display text-4xl tracking-punch">Front Office</h2>
        {/* TODO: v0 — staff directory. */}
        <div className="mt-6 rounded-sm border border-ink-line bg-ink-soft p-10 text-bone-muted">
          Staff directory pending — will render from Sanity `staffMember` documents.
        </div>
      </section>

      <section className="mt-16">
        <h2 className="display text-4xl tracking-punch">Internships</h2>
        <p className="mt-4 max-w-3xl text-bone-muted">
          Every summer the Dragons hire college interns in game ops, media, and community relations. Open applications in March.
        </p>
      </section>
    </div>
  );
}
