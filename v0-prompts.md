# v0 Prompts — Homepage Directions

Paste these into [v0.dev](https://v0.dev). Each block is a single prompt. Generate the hero first; if the direction feels right, continue with the rest of the sections in the same v0 thread so the style propagates.

Palette and type are already defined in `tailwind.config.ts` — v0 will use your custom tokens once you paste them:

```
Colors:
  ink (near-black #0A0A0A)     — primary background
  ink-soft (#141414)            — section backgrounds
  ink-line (#1F1F1F)            — hairlines
  ember (#E04A1F)               — dragon fire CTA accent
  ember-deep (#B33310)          — hover/pressed
  ember-warm (#F17A2A)          — highlight on dark
  bone (#F5F2EC)                — body text
  bone-muted (#B8B3A9)          — secondary text
  scale (#2F7D3A)               — selective dragon-green highlight

Type:
  font-display  — Bebas Neue (condensed caps, headlines only)
  font-body     — Inter (body, UI)

Voice:
  Short. Confident. Swagger. "Catch a game." Never "come experience baseball
  the way it was meant to be played." Contractions are fine.
```

---

## Direction A — "Dark + Fire" (Bananas-inspired energy)

The loud one. Black field, ember hits, condensed caps screaming at you, photography of crowds and fireworks. Feels like you walked into a packed ballpark after sundown. Everything is one CTA away from "GET TICKETS."

### A.1 — Hero

> Design a full-bleed hero section for a Perfect Game Collegiate Baseball League team called the **Glens Falls Dragons**. Target feeling: "Oh, this is a thing. I want to go."
>
> - Background: a looping muted video of a crowd cheering at a summer ballpark at night with fireworks overhead. Dark overlay for legibility.
> - Foreground: small orange eyebrow text "East Field · Glens Falls, NY" above a massive condensed-caps headline in three lines: "Summer" / "belongs to" / "The Dragons." The last line in ember orange (#E04A1F).
> - Subhead below: "Fireworks. Theme nights. Kids running the bases. PGCBL baseball the way a Friday night should feel."
> - Primary CTA: **GET TICKETS** (ember background, bone text, condensed caps). Secondary text link: "See the Schedule →" (bone-muted).
> - Subtle film grain overlay. Edges of the hero should feel cinematic, not webby.
> - Use Bebas Neue for the headline, Inter for body. Mobile-first, stack to ~90vh.

### A.2 — "What's a Dragons Game?" tile grid

> Four-tile photo grid, full-bleed images, ember-to-black gradient on each tile, big condensed-caps 2-word label in the bottom-left of each tile with a one-line subhead underneath. Hover = slight zoom on the image.
>
> Tiles: "Fireworks / Every Friday", "Kids Run / Postgame tradition", "Dollar Dogs / Tuesdays", "Theme Nights / All summer".
>
> Eyebrow on the section: "What's a Dragons Game?" (ember). Section headline above grid: "Not just baseball. A night you'll actually remember."

### A.3 — Upcoming 5 Games strip

> Dense but legible list. Four-column layout on desktop: date (condensed caps, big), opponent + home/away, promo-night tag (ember text), Buy Tickets CTA on the right. On mobile, stack.
>
> Divided by hairlines (ink-line). Each home-game row has an ember CTA. Away games show a muted "Away Game" label. Top of section: eyebrow "Up Next", headline "The Next Five Games", link on the right "Full Schedule →".

### A.4 — Featured Player card

> Split editorial layout. Left: tall portrait image of a player, jersey number 22 overlaid huge in the bottom-left corner in bone at 80% opacity. Right: eyebrow "Featured Player", massive condensed-caps name, position/college/hometown subline, three-stat row in huge condensed numbers (AVG / HR / SB) with tiny uppercase labels, and a "Meet the Roster →" link.

---

## Direction B — "MiLB Polish with Dragons Edge"

The more grown-up take. Still dark, still ember accents, but cleaner — closer to how the Richmond Flying Squirrels and CarMax Park present. More photography, less shouting. Trades some Bananas energy for operational credibility. Works better if the plan is to scale toward 100k+ fans/season and the front office wants to look like a pro operation.

### B.1 — Hero

> Full-bleed hero. Dark photograph of East Field at dusk, crowd in soft focus, hero imagery feels like a magazine cover rather than a highlight reel. Ember orange used surgically.
>
> - Eyebrow: "2026 Season · Glens Falls, NY"
> - Headline: "A summer tradition. Sharper every year." — condensed caps, bone, no color shift.
> - Subhead: "Fifteen years in the Adirondacks. Forty-nine games. One city behind them."
> - CTAs: "Get Tickets" (ember) and "2026 Schedule" (outlined bone button).
> - Quiet film grain. Hero is 70vh, not 90vh — leaves room for the next-game card to peek.

### B.2 — Next Home Game card (peek-above-the-fold)

> Horizontal card docked just under the hero. Left: "Next Home Game" eyebrow + large date/time. Middle: opponent + promo-night tag. Right: three-block countdown (days/hours/minutes in huge condensed numerals). Far right: "Buy Tickets" ember CTA.
>
> Background: ink-soft. Top and bottom hairlines. MiLB-clean, not busy.

### B.3 — Schedule preview strip

> Same layout as Direction A.3 but quieter — thinner type weights, hairlines instead of heavy dividers. Promo-night chips are subtle, not loud.

### B.4 — Featured Player

> Editorial but restrained. Headshot centered in a 4:5 frame, fine border. Name in large condensed caps centered below. One stat line. Short bio quote. No huge overlaid jersey number — just the card.

---

## Shared sections (work for either direction)

### Sponsor band

> Horizontal logo strip, monochrome logos on dark background. Top and bottom hairlines. Label on the left: "Powered by the North Country" (tiny, uppercase, muted). Right: "Become a Sponsor →" link. Logos dim to 70% opacity, go to 100% on hover.

### Email signup + Instagram feed

> Two-column. Left: eyebrow "Stay in the Loop", headline "Theme nights. Giveaways. Straight to your inbox." Single email input + ember "Sign Up" button inline (stack on mobile). Fine print: "No spam. Ever. Unsubscribe anytime."
>
> Right: "From the Diamond" label, "@glensfallsdragons" heading in condensed caps, 3x2 grid of Instagram tiles (square, hairline borders).

---

## Which to pick?

**Direction A** if the audience is predominantly Friday-night families and summer tourists who need to feel the energy to buy. Higher conversion for the ticket-buyer ≠ baseball-fan persona. More work to photograph (you need crowd/fireworks footage before launch).

**Direction B** if the front office wants to look established and signal credibility to sponsors/partners before fan energy kicks in. Easier to populate with static photography now and swap to video later.

Default recommendation: **A**. The strategic north star from `dragons-project-context.md` is "cannot out-MiLB MiLB — can out-personality almost anyone." Direction B is MiLB; Direction A is the strategy.

---

## How to feed v0 the file it's updating

After v0 returns a result, paste the JSX into the matching component file. For example:

- Direction A.1 → `components/sections/hero.tsx`
- Direction A.2 → `components/sections/dragons-game-tiles.tsx`
- Direction A.3 → `components/sections/upcoming-games.tsx`
- Direction A.4 → `components/sections/featured-player.tsx`
- Shared sponsor band → `components/sections/sponsor-band.tsx`
- Shared email/IG → `components/sections/email-signup.tsx`
- Next-game card (B.2) → `components/sections/next-game.tsx`

Keep the `// HOME — ...` header comment. Keep the exported function name. Don't import new fonts — the project already wires Bebas Neue + Inter globally.
