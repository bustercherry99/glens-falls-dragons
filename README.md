# Glens Falls Dragons — Website

Custom Next.js + Sanity build for the Glens Falls Dragons, a Perfect Game Collegiate Baseball League (PGCBL) summer wood-bat team at East Field, Glens Falls, NY.

**Strategy north star:** sell the *night out*, not baseball. Copy the Savannah Bananas energy on personality and promo nights. Borrow the functional bones (schedule grid, ballpark fan guide, sponsor tiers) from a top MiLB site. This is an Adirondacks family Friday night, packaged.

---

## Tech

- **Next.js 15** (App Router, TypeScript) — deployed on Vercel.
- **Sanity CMS** — embedded at `/studio`. Roster, schedule, promo nights, sponsors, news, staff, fan-guide entries, site-settings singleton.
- **Tailwind 3.4** with brand tokens (`ink` / `ember` / `bone` / `scale`).
- **next/font** — Bebas Neue (display) + Inter (body).
- **Etix** — ticketing link-out. Never built in-house.
- **Shopify** — merch embed on `/shop`.

---

## Folder layout

```
app/                       Next.js App Router — one folder per page
  layout.tsx               Root shell (nav + footer + fonts + metadata)
  globals.css              Tailwind + grain utility + focus ring
  page.tsx                 HOME — composes section components in blueprint order
  schedule/                SCHEDULE page stub
  roster/                  ROSTER page stub
  promo-nights/            PROMO NIGHTS page stub
  tickets/                 TICKETS — tier cards, each CTA routes to Etix
  east-field/              EAST FIELD — ballpark page + A–Z guide anchor
  community/               COMMUNITY — camps, host families, schools
  shop/                    SHOP — Shopify embed placeholder
  sponsors/                SPONSORS — wall + become-a-sponsor form
  news/                    NEWS & MEDIA page stub
  about/                   ABOUT / FRONT OFFICE page stub
  contact/                 CONTACT
  studio/[[...tool]]/      Embedded Sanity Studio — /studio

components/
  site-nav.tsx             Sticky primary nav, sr-friendly, Get Tickets CTA
  site-footer.tsx          Four-column footer
  sections/                Home page sections — each is a v0 refine target
    hero.tsx
    next-game.tsx
    dragons-game-tiles.tsx
    upcoming-games.tsx
    featured-player.tsx
    sponsor-band.tsx
    email-signup.tsx

lib/
  fonts.ts                 Bebas Neue + Inter wired with CSS variables
  sanity/
    client.ts              createClient + urlFor image builder
    queries.ts             GROQ queries for every data read the site needs

sanity/
  schemas/
    index.ts               Schema registry
    player.ts              Roster cards
    game.ts                Schedule + next-game
    promoNight.ts          Theme nights
    sponsor.ts             Sponsor wall
    newsPost.ts            News/media
    staffMember.ts         Front office
    fanGuideEntry.ts       A–Z ballpark guide
    siteSettings.ts        Singleton — featured player, hero video, announcement

sanity.config.ts           Studio config — loads schemas, structure, vision

v0-prompts.md              Ready-to-paste v0 prompts for Homepage Directions A and B
dragons-site-moodboard.md  Build blueprint (source of truth)
dragons-project-context.md Context doc for handoff to future sessions
```

---

## Local setup

```bash
# 1. Install deps
npm install

# 2. Create the Sanity project
#    https://sanity.io/manage → new project → keep the projectId + dataset handy
cp .env.example .env.local
# fill in NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET

# 3. Dev server
npm run dev
# site:    http://localhost:3000
# studio:  http://localhost:3000/studio
```

First time you load `/studio`, Sanity will prompt you to sign in and authorize the studio for your project. Add your dad's email as an editor once the studio is up.

---

## Working with v0

The home-page section components in `components/sections/` are intentionally unstyled-minus-the-tokens. The way to refine them:

1. Pick a section file (e.g. `components/sections/hero.tsx`).
2. Open [v0.dev](https://v0.dev) and paste the matching prompt from `v0-prompts.md`.
3. v0 returns a visual. Iterate inside v0 until it looks right.
4. Copy the JSX back into the section file. Keep the `// HOME — …` comment header so the blueprint traceability survives.
5. Preserve the component's props and the export name — the page file imports by name.

Don't regenerate whole pages in v0. Generate one section at a time. That's how you keep the site coherent when you're iterating fast.

---

## Content model — what lives in Sanity, what lives in code

**In Sanity (your dad, an intern, or you edit without a deploy):**

- Roster — players for the current season
- Games — schedule, scores, promo-night tag, Etix URL
- Promo Nights — theme-night cards with hero photo
- Sponsors — logo wall by tier
- News Posts — recaps, photo galleries, press releases
- Staff Members — front office
- Fan Guide Entries — A–Z glossary on the East Field page
- Site Settings — featured player, hero video, announcement banner

**In code (requires a PR + deploy):**

- Navigation structure, page routes, voice/copy on "static" sections, promo tier definitions, palette, type.

Rule of thumb: if it changes within a season, Sanity. If it changes between seasons (rarely), code.

---

## Deploy

1. Push to GitHub.
2. Import the repo into Vercel.
3. Add the four `NEXT_PUBLIC_SANITY_*` env vars from `.env.local`.
4. Add `SANITY_API_READ_TOKEN` (optional — only for drafts preview).
5. Deploy. Vercel will give you a `*.vercel.app` URL — test it end to end.
6. Point `glensfallsdragons.com` at the Vercel deployment (add the domain in Vercel → set A/CNAME per Vercel instructions).

---

## Open decisions still to answer

Carried over from `dragons-project-context.md`:

1. **Brand** — inherit existing logo/colors, or refresh?
2. **Photos** — existing library, or stage a game-night shoot?
3. **Promo calendar** — 2026 list set, or mock-then-approve?
4. **CMS owner** — who edits day-one? (Informs Studio training investment.)
5. **Ticketing** — Etix confirmed? (Assumed default.)
6. **Merch** — existing Shopify store, or spin up new?

The frame works regardless of these answers. They only gate content load.

---

## Next moves

- Answer whichever open decisions you can.
- Pick a v0 direction (A or B — see `v0-prompts.md`) and generate the hero.
- Create the Sanity project, add env vars, load two or three real players + games.
- Swap the home page placeholders for live Sanity reads (queries already written in `lib/sanity/queries.ts`).
- Put the domain on Vercel.
