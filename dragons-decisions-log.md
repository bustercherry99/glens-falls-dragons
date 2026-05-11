# Dragons — Decisions Log

Running record of what's been decided, what's open, and what direction the project is heading.

**How to use this file:**

- New decision locked? Add it under *Decisions Made* with the date.
- Strategy shift or new direction? Add it under *Active Direction*.
- Open question resolved? Move it from *Open Decisions* to *Decisions Made*.
- README.md is for engineering (stack, setup, folders). This file is for direction.
- Every new chat on this project should read this on open. Every chat should update it before closing.

---

## Active Direction (as of 2026-04-21)

### Player profiles — Savannah Bananas model

Player pages treat roster members like characters, not stats. Personality-forward.

- Hero **action shot** + swipe/hover reveals a **personality shot** (goofy portrait or signature move)
- Name, number, **nickname** (give him one if he doesn't have one)
- "Home → Dragons" line: hometown, college, class year
- **Walk-up song** (Spotify embed ideal)
- **Three fun facts** (host family's dog counts)
- Season stats as a small strip near the bottom — present, not the hero
- Instagram handle front and center
- **3–5 "Dragons Moments"** short-form video clips per player

Player Sanity schema (`sanity/schemas/player.ts`) needs these fields added when we revisit it: `nickname`, `walkUpSong` (or Spotify URL), `funFacts` (array of strings), `videoClips` (array of file refs or URLs). Existing fields (headshot, actionPhoto, socials, bio, hometown, college, classYear) already cover the rest.

### Video-first content strategy

Short-form video IS the brand. Treat the team like the Bananas treat theirs.

- **Hire a part-time Content Creator** for summer 2026. Job posting: `dragons-job-posting-content-creator.md`.
- Each player posts to their own socials and tags the team. UGC + one dedicated shooter = content machine.
- **Media release** baked into the player agreement on day 1 (non-negotiable). Same at East Field gates ("by entering you consent to being filmed").
- Homepage hero = rotating 6-second clip reel, not a static photo.
- Player profile pages embed TikTok/Reels **directly** — preserves algorithmic reach, don't self-host.
- Optional dedicated "Dragons Moments" page = grid of embedded posts.

---

## Decisions Made

| Date | Decision | Notes |
|---|---|---|
| 2026-04-21 | Stack locked | Next.js 15 + Vercel + Sanity CMS + Etix (link-out) + Shopify (embed) |
| 2026-04-21 | Templates rejected | No Framer, Squarespace, Lovable, Webflow. Custom build only. |
| 2026-04-21 | 12-page sitemap | Home, Schedule, Roster, Promo Nights, Tickets, East Field, Community, Shop, Sponsors, News/Media, About, Contact |
| 2026-04-21 | Voice | Short, confident, a little swagger. "Catch a game," never "come experience baseball the way it was meant to be played." |
| 2026-04-21 | Visual direction (provisional) | Near-black + ember orange/red + off-white + selective dragon-green. Bebas Neue display + Inter body. Revisable. |
| 2026-04-21 | North star | Sell the night-out, not baseball. Savannah Bananas on personality/promo + MiLB functional bones for operations. |
| 2026-04-21 | Audience | Local Adirondacks families + Lake George summer tourists. Not prospect scouts. |
| 2026-04-21 | Player profile model | Savannah Bananas style — personality over stats (see Active Direction). |
| 2026-04-21 | Content strategy | Video-first. Dedicated summer content creator + player UGC + media releases day 1. |
| 2026-05-11 | Dragons Info section built | Hub page + 3 sub-pages (Host a Player, Internship Opportunities, Cooper's Corner). Wired into homepage nav as a hover dropdown. Cooper's Corner page intentionally drops the "third-baseline location" and "Last of the Mohicans" tie-in — neither exists IRL. |

---

## Open Decisions

**Blocking Phase 2 (v0 homepage drafts):**

1. **Brand** — inherit existing logo/colors, or refresh?
2. **Photos** — existing library, or stage a game-night shoot?
3. **Promo calendar** — 2026 list set, or mock-then-approve?
4. **CMS owner** — who edits day-one? (Informs Studio training investment.)
5. **Ticketing** — Etix confirmed? (Assumed default.)
6. **Merch** — existing Shopify store, or spin up new?

**New opens from 2026-04-21 conversation:**

7. **Content creator budget** — stipend amount or per-game rate for summer 2026 hire?
8. **Player media release** — who drafts? Needs to be baked into player agreement day 1.
9. **Season dates** — confirm exact 2026 PGCBL home dates for Dragons.
10. **Application email** — set up `content@glensfallsdragons.com` or route through an existing inbox?
11. **Equipment** — does the team provide a camera/gimbal, or is it BYO for the content creator?

---

## Related Files

- `README.md` — engineering setup, tech stack, folder layout
- `v0-prompts.md` — ready-to-paste v0 prompts for home sections
- `dragons-site-moodboard.md` — visual direction source of truth
- `dragons-project-context.md` — handoff context for future sessions
- `dragons-job-posting-content-creator.md` — summer 2026 content creator JD

---

## Changelog (human-readable project diary)

**2026-05-11**

- Built the Dragons Info section: `dragons-info.html` (hub), `host-a-player.html`, `internship-opportunities.html`, `coopers-corner.html`.
- Wired Dragons Info into the homepage nav as a hover dropdown (Host a Player / Internship Opportunities / Cooper's Corner).
- Trimmed Cooper's Corner page after Erik review — no third-baseline "Cooper's Corner" spot at East Field, no Last of the Mohicans / James Fenimore Cooper tie-in.
- Note: internships are unpaid — kept off the page.

**2026-04-21**

- Kicked off. Stack locked, sitemap set, voice defined, Next.js + Sanity scaffolded.
- Decided player profiles follow the Savannah Bananas personality-first model.
- Decided content strategy is video-first: dedicated summer Content Creator + player UGC.
- Drafted Content Creator job posting (`dragons-job-posting-content-creator.md`).
- Created this decisions log.
