// HOME — EMAIL SIGNUP + INSTAGRAM FEED
// Two-column: left = newsletter signup, right = Instagram grid (embed via Curator/Juicer or Meta Graph).
// Voice: punchy, one-line value prop. No "join our community for updates" mush.
export function EmailSignup() {
  return (
    <section className="py-20 md:py-28">
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-huge text-ember">Stay in the Loop</p>
          <h2 className="display mt-3 text-5xl leading-none tracking-punch md:text-6xl">
            Theme nights. Giveaways.
            <br />
            <span className="text-bone-muted">Straight to your inbox.</span>
          </h2>

          {/* TODO: wire to a real provider (Klaviyo, Mailchimp, ConvertKit). Placeholder action for now. */}
          <form action="/api/subscribe" method="post" className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="you@address.com"
              className="h-12 flex-1 rounded-sm border border-ink-line bg-ink-soft px-4 text-bone placeholder:text-bone-muted/70 focus:border-ember focus:outline-none"
            />
            <button
              type="submit"
              className="display inline-flex h-12 items-center justify-center rounded-sm bg-ember px-6 text-sm tracking-huge text-bone hover:bg-ember-deep"
            >
              Sign Up
            </button>
          </form>
          <p className="mt-3 text-xs text-bone-muted">No spam. Ever. Unsubscribe anytime.</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-huge text-bone-muted">From the Diamond</p>
          <h3 className="display mt-3 text-3xl tracking-punch">@glensfallsdragons</h3>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {/* TODO: replace tiles with real Instagram embed. */}
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                aria-hidden
                className="aspect-square border border-ink-line bg-gradient-to-br from-ember-deep/20 to-ink"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
