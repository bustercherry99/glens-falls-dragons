# Scoring Brain — Standalone Project Handoff

Paste this entire file into the new project as the first context document. Bring `scorebook-lab.html` along with it — that's the working prototype.

---

## What this is

A digital scorebook for baseball. The fan opens it on their phone in the stands, taps an at-bat outcome on a giant interactive diamond, and the app records the game pitch-by-pitch (eventually) the way a real paper scorebook would — but without making a casual fan feel like they're flying a 747.

Working title: **Scoring Brain**.

The motivating use case: hand a fan at a Glens Falls Dragons game (PGCBL summer wood-bat ball, East Field, Glens Falls NY) a tool that turns "watching the game" into "scoring the game," and reward them at the end with a sponsor-backed prize for completing all 9 innings (free hot dog at concessions, etc.).

It started as a sub-feature of the Dragons website rebuild but is being broken out into its own standalone project because it has its own product DNA — it's a tool, not a marketing site. It needs to be designed, prototyped, and stress-tested on its own.

---

## Why standalone

- The Dragons site is content-driven (schedule, roster, promo nights, sponsors). The scorebook is a real interactive app with state, persistence, mid-game UX decisions, and edge cases (substitutions, double plays, sac flies, contested calls).
- Iteration speed: the lab can be a single self-contained HTML file with no build step. Drop it on a phone via a URL, test it during a real game, iterate the next day.
- Eventually it will live inside the Dragons website at `/scorebook` — the production version is a React (Next.js) component. But the design work happens in the standalone lab first.

---

## Current state — `scorebook-lab.html` (Iteration 1)

A single self-contained HTML file. Open it in a browser, no build step. Dark theme (near-black + ember orange + bone). All state in JS, no backend.

### What's wired

**Top of page — Linescore**
- Full scoreboard table: 9 inning columns + R/H/E totals
- Highlights the current half-inning
- Future innings render blank, completed innings show the run total

**Now-Batting strip (left panel)**
- Player name, number, position
- Inning display ("Inning 1 · ▲ Top")
- Outs as 3 dots
- Mini-diamond showing who's on base — tap any base to override the runner there (advance, score, out, move, place from lineup)
- "Next Batter →" button commits the current at-bat to game state

**The Big Cell (center of left panel)**
- Giant SVG diamond on a 240×240 viewBox
- Tap a base corner (1B / 2B / 3B / Home) to record a hit to that base
- Tap the center to open the "What Happened?" modal (the out picker)
- Renders advance lines from home around the diamond as the runner progresses
- Diamond fills with ember tint when the runner scored
- Shows the notation in the center ("1B", "2B", "HR", "K", "6-3", etc.)
- Below the diamond: result panel showing notation + plain-English description ("Single.", "Strikeout looking.", "Ground out: SS → 1B.")

**Quick-action buttons (under the diamond)**
- One-tap: K, ꓘ (looking), BB, HBP
- "More…" opens the full out picker
- ⌫ clears the cell

**Out picker modal — `openOutPicker()`**
- Quick row at top: K, ꓘ, BB, IBB, HBP, FC, SH, SF, CI — one-tap and done
- Below: "Out by fielding play" buttons — Ground / Fly / Line / Pop / Foul
- Picking a type reveals a baseball field diagram with all 9 fielder positions
- Tap fielders in the order they touched the ball — auto-builds notation
  - Single tap on ground = unassisted (e.g. "3U" for first baseman unassisted)
  - Two taps on ground = "6-3" (SS → 1B), three taps = "6-4-3" (double play)
  - Fly/Line/Pop = single fielder ("F8", "L4", "P5")
- Live "Building" preview shows the notation as you tap

**Between-batter events panel**
- Buttons: + Wild Pitch, + Passed Ball, + Stolen Base, + Caught Stealing, + Balk, + Pickoff
- SB/CS/PO prompt for the base
- Each event applies to game state immediately (runners advance on WP/PB/BK, runner moves on SB, runner removed + out added on CS/PO)
- Logged to a visible event list with timestamp + remove button

**Roster panel (right side)**
- Three sections: Active Lineup (9 batters in order), Bench, Out of Game
- Tap any lineup row to jump the "now batting" pointer to that slot
- "Sub" button on each lineup row → substitution modal (pick from bench OR add a new player on the fly; outgoing player goes to "Out of Game" and can't return — that's baseball)
- "+ add" buttons to add active or bench players manually

**Lineup card OCR (📷 Scan Card button)**
- Coach snaps a photo of the gameday lineup card
- Currently a mock — uses a stubbed extraction with 9 names after a fake delay
- UX flow is real: pick photo → "Reading the card…" → extracted rows are editable → "Replace Active Lineup" applies them
- Production: replace `MOCK_OCR` block with a real fetch to a vision API (Claude / OpenAI)

**Game engine (the actual brain)**
- `computeAdvancement(batter, ab)` — given an at-bat, returns new bases + runs scored + outs added
  - Singles advance everyone one base
  - Doubles score from 2nd & 3rd, 1B → 3B
  - Triples clear the bases
  - HR = everyone scores
  - Walks force only when bases load up behind
  - Errors / FC: conservatively advance like a single (manual override available)
  - Sac fly scores from 3rd, sac bunt advances 2→3 and 1→2
- `commitAtBat()` writes the result to game state, updates linescore + hits + errors
- `checkInningFlip()` flips half-innings when 3 outs recorded — clears bases, resets outs, increments inning
- `applyEventToBases(code)` handles between-batter events
- Runner overrides on the mini-diamond let the scorer manually fix the engine's guess

**Vocabulary reference (collapsible at bottom)**
- Full notation glossary — Hits, Strikeouts, Fielding outs (with fielder-sequence explanation), Reached base, Between-batter events
- Useful while iterating; might become a fan-facing "How to read this" panel later

### What's missing (the holes)

These are the biggest gaps in the brain — pick the order to close them:

1. **Two-team flip — THE BIG ONE.** The current lab simulates one batting lineup only. `whoIsBatting()` is hardcoded to `"away"`. Half-innings flip in the engine, but the batting team and active lineup don't actually swap. Until this is wired, you cannot score a real game end-to-end. This is the obvious next iteration.

2. **Pitcher tracking.** Whoever's on the mound is currently invisible. A real scorebook tracks IP (innings pitched), strikeouts, walks, hits, runs, ER, pitch count. When the OTHER team is hitting, the focus shifts to the pitcher. Needs a pitcher panel and a pitcher-change flow.

3. **Pitch-by-pitch (B/S/F).** Each at-bat has a pitch sequence (ball, strike, foul, in-play). Optional but every serious scorebook does it — and it unlocks pitch-count tracking automatically.

4. **RBI tracking.** Currently inferred from runs scoring on a hit. Needs to be explicit per at-bat — the batter who drove in a run gets credited.

5. **Casual vs Classic mode toggle.** Some fans want 4 buttons (hit / out / walk / error). Others want full notation. One UI or two?

6. **Detailed DP / sac logic.** The engine has TODO comments around double plays and proper sac handling. Currently the user has to manually override on the bases panel.

7. **End-of-game state.** When inning 9 ends with the home team ahead (or extras break), the brain should declare the game complete, lock the box score, and trigger the sponsor reward / shareable link / save-as-PDF flow.

8. **Save / share / replay.** Auto-save to localStorage exists in the React version (`components/scorebook/scorebook.tsx`) — the lab doesn't yet. Needs export to JSON, shareable URL, optional Sanity persistence for a leaderboard.

### Open design questions (still unresolved from Iteration 1)

- Is the field-diagram input the right move for grounders / flies, or too clever for a casual fan?
- Pitch-by-pitch — required or optional toggle?
- Mode toggle: casual (3 outcomes) vs classic (full notation), or one unified UI?
- For RBI: infer from home-plate taps, or make the user mark each one explicitly?
- The "scan lineup card" UX is mocked — when do we wire the real OCR call?

---

## Visual + brand system

The lab uses a deliberate visual language. Keep it consistent in the standalone project.

```
--ink:        #0A0A0A   (background)
--ink-soft:   #141414   (panels)
--ink-line:   #1F1F1F   (borders)
--ember:      #E04A1F   (primary accent — buttons, highlights)
--ember-deep: #B33310   (hover state for ember)
--ember-warm: #F17A2A   (numeric callouts)
--bone:       #F5F2EC   (primary text)
--bone-muted: #B8B3A9   (secondary text)
--grass:      #2F7D3A   (decorative — outfield)
--dirt:       #6b4b32   (decorative — infield)
```

**Type:**
- Display: Impact / Arial Narrow Bold (substitute Bebas Neue when bringing into the React build) — uppercase, slight letter-spacing, used for H1/H2.
- Body: system-ui / -apple-system / Segoe UI.
- Mono: ui-monospace / SF Mono / Consolas — used for all notation, codes, scores.

**Voice:**
- Short, confident, a little swagger.
- "Tap the diamond. See what comes out." not "Welcome to your interactive scorebook experience."
- Section kickers: tiny uppercase ember labels above headers.

---

## Architecture decisions to carry over

- **Single-file HTML for the lab.** No framework, no build, no dependencies. It loads in a phone browser instantly. Iterate in the lab, port to React later.
- **Production target is React (a Next.js component at `/scorebook`).** A React version already exists at `components/scorebook/scorebook.tsx` in the Dragons codebase — but it's behind the lab in feature scope. The lab is the source of truth for the brain; the React version will catch up.
- **State persists to localStorage in production** so a fan can close the tab and pick the game back up.
- **Save Game = JSON download + browser print-to-PDF.** Cheap, dependency-free, works on iOS Safari. Eventually post completed scorebooks to a backend collection for a leaderboard.
- **Roster comes from a CMS in production** (Sanity, in the Dragons case). Lab uses a hard-coded stub roster.
- **Sponsor reward is one document per game night** with prize, sponsor, redemption location, and a deterministic code that hashes from `${date}-${away}-${home}`. Codes are unique per game; one redemption per fan.

---

## Files to bring into the new project

From the current Dragons workspace (`C:\Users\erikb\Documents\Claude\Projects\DRAGONS WEBSITE\`):

| File | Purpose |
|---|---|
| `scorebook-lab.html` | The Iteration 1 prototype — self-contained, drop it in and open in a browser |
| `scorebook-preview.html` | Earlier visual preview (optional — you can probably skip) |
| `components/scorebook/scorebook.tsx` | The React/Next.js version (behind the lab, but useful as a reference for the eventual production port) |
| `app/scorebook/page.tsx` | The Next.js page wrapper (just renders the component) |
| `scoring-brain-handoff.md` | This file |

Drop all of these into the new project's workspace folder.

---

## Suggested first prompt to the new project

> I'm continuing a digital scorebook prototype called the Scoring Brain. Read `scoring-brain-handoff.md` for full context, then read `scorebook-lab.html` to see the current state of Iteration 1. The next iteration is wiring up the two-team flip so we can actually score a full game with both home and away batting. Let's start there.

(Or swap the last sentence for whichever hole you want to close first.)
