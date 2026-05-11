"use client";

import { useState } from "react";
import Link from "next/link";

// 2026 Glens Falls Dragons schedule — source of truth is here.
// Game data keyed by ISO date. Move to Sanity later.
type Game = { date: string; type: "home" | "away"; opp: string };

const GAMES: Game[] = [
  // May
  { date: "2026-05-30", type: "home", opp: "Saugerties Stallions" },
  { date: "2026-05-31", type: "home", opp: "Utica Blue Sox" },
  // June
  { date: "2026-06-01", type: "away", opp: "Oneonta Outlaws" },
  { date: "2026-06-03", type: "away", opp: "Oneonta Outlaws" },
  { date: "2026-06-05", type: "home", opp: "Amsterdam Mohawks" },
  { date: "2026-06-06", type: "away", opp: "Mohawk Valley" },
  { date: "2026-06-08", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-06-09", type: "home", opp: "Amsterdam Mohawks" },
  { date: "2026-06-10", type: "home", opp: "Oneonta Outlaws" },
  { date: "2026-06-11", type: "away", opp: "Mohawk Valley" },
  { date: "2026-06-12", type: "away", opp: "Oneonta Outlaws" },
  { date: "2026-06-14", type: "away", opp: "Boonville Lumberjacks" },
  { date: "2026-06-15", type: "away", opp: "Utica Blue Sox" },
  { date: "2026-06-16", type: "home", opp: "Boonville Lumberjacks" },
  { date: "2026-06-18", type: "away", opp: "Amsterdam Mohawks" },
  { date: "2026-06-19", type: "home", opp: "Mohawk Valley" },
  { date: "2026-06-20", type: "away", opp: "Boonville Lumberjacks" },
  { date: "2026-06-21", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-06-23", type: "home", opp: "Oneonta Outlaws" },
  { date: "2026-06-24", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-06-25", type: "away", opp: "Oneonta Outlaws" },
  { date: "2026-06-26", type: "home", opp: "Mohawk Valley" },
  { date: "2026-06-28", type: "home", opp: "Amsterdam Mohawks" },
  { date: "2026-06-29", type: "away", opp: "Utica Blue Sox" },
  { date: "2026-06-30", type: "away", opp: "Amsterdam Mohawks" },
  // July
  { date: "2026-07-01", type: "home", opp: "Boonville Lumberjacks" },
  { date: "2026-07-04", type: "away", opp: "Amsterdam Mohawks" },
  { date: "2026-07-05", type: "home", opp: "Oneonta Outlaws" },
  { date: "2026-07-07", type: "home", opp: "Mohawk Valley" },
  { date: "2026-07-08", type: "away", opp: "Boonville Lumberjacks" },
  { date: "2026-07-09", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-07-10", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-07-11", type: "away", opp: "Albany Dutchmen" },
  { date: "2026-07-12", type: "home", opp: "Amsterdam Mohawks" },
  { date: "2026-07-13", type: "away", opp: "Boonville Lumberjacks" },
  { date: "2026-07-15", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-07-16", type: "away", opp: "Utica Blue Sox" },
  { date: "2026-07-17", type: "away", opp: "Saugerties Stallions" },
  { date: "2026-07-20", type: "home", opp: "Oneonta Outlaws" },
  { date: "2026-07-21", type: "away", opp: "Amsterdam Mohawks" },
  { date: "2026-07-23", type: "home", opp: "Saugerties Stallions" },
  { date: "2026-07-24", type: "home", opp: "Mohawk Valley" },
  { date: "2026-07-25", type: "home", opp: "Utica Blue Sox" },
  { date: "2026-07-26", type: "away", opp: "Saugerties Stallions" }
];

const MONTHS = [
  { label: "May",  year: 2026, month: 5, days: 31 },
  { label: "June", year: 2026, month: 6, days: 30 },
  { label: "July", year: 2026, month: 7, days: 31 }
];

const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOW_LONG  = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function pad(n: number) { return String(n).padStart(2, "0"); }

// Map: ISO date → game (for O(1) calendar lookups).
const gameByDate = new Map(GAMES.map((g) => [g.date, g]));

// Parse "2026-06-05" → { year, month, day }
function parseISO(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m, day: d };
}

// Day-of-week for a given ISO date.
function dowOf(iso: string): number {
  const { year, month, day } = parseISO(iso);
  return new Date(year, month - 1, day).getDay();
}

// Pretty-format date number + month for list view.
function formatDate(iso: string) {
  const { month, day } = parseISO(iso);
  return `${MONTH_NAMES[month]} ${day}`;
}

// Group games by month for list view.
function gamesByMonth() {
  const groups: Record<string, Game[]> = { May: [], June: [], July: [] };
  for (const g of GAMES) {
    const { month } = parseISO(g.date);
    const monthLabel = MONTH_NAMES[month];
    if (groups[monthLabel]) groups[monthLabel].push(g);
  }
  return groups;
}

export function ScheduleClient() {
  const [view, setView] = useState<"list" | "cal">("list");
  const monthGroups = gamesByMonth();

  return (
    <>
      {/* Print-only header + footer styling. */}
      <style dangerouslySetInnerHTML={{ __html: PRINT_STYLES }} />

      {/* Print-only header — hidden on screen, shown when printing. */}
      <div className="print-only-header">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/dragons-logo.png" alt="Glens Falls Dragons" />
        <div>
          <h1>Glens Falls Dragons</h1>
          <p>2026 Season Schedule · Perfect Game Collegiate Baseball League</p>
        </div>
        <span className="print-url">glensfallsdragons.com</span>
      </div>

      <div className="container py-16 md:py-24">
        <p className="text-xs uppercase tracking-huge text-ember">2026 Season</p>
        <h1 className="display mt-3 text-6xl tracking-punch md:text-8xl">Schedule</h1>
        <p className="mt-4 max-w-2xl text-lg text-bone-muted">
          Every game. Home nights tagged. All at East Field, Glens Falls NY.
        </p>

        {/* View toggle + print */}
        <div className="no-print mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={`display inline-flex h-10 items-center rounded-sm px-5 text-sm tracking-huge transition-colors ${
              view === "list"
                ? "bg-ember text-bone"
                : "border border-ink-line text-bone-muted hover:border-bone/50 hover:text-bone"
            }`}
          >
            ☰ List
          </button>
          <button
            type="button"
            onClick={() => setView("cal")}
            aria-pressed={view === "cal"}
            className={`display inline-flex h-10 items-center rounded-sm px-5 text-sm tracking-huge transition-colors ${
              view === "cal"
                ? "bg-ember text-bone"
                : "border border-ink-line text-bone-muted hover:border-bone/50 hover:text-bone"
            }`}
          >
            ▦ Calendar
          </button>
          <button
            type="button"
            onClick={() => typeof window !== "undefined" && window.print()}
            className="display inline-flex h-10 items-center rounded-sm border border-ink-line px-5 text-sm tracking-huge text-bone-muted hover:border-bone/50 hover:text-bone"
          >
            🖨 Print
          </button>
        </div>

        {/* Legend */}
        <div className="no-print mt-6 flex gap-6 text-sm">
          <span className="flex items-center gap-2 text-bone-muted">
            <span className="inline-block h-3 w-3 rounded-sm bg-ember" /> Home — East Field
          </span>
          <span className="flex items-center gap-2 text-bone-muted">
            <span className="inline-block h-3 w-3 rounded-sm border border-ink-line" /> Away
          </span>
        </div>

        {/* LIST VIEW */}
        <div className={`schedule-list ${view === "list" ? "block" : "hidden print:block"}`}>
          <div className="mt-12">
            {MONTHS.map((m) => (
              <section key={m.label} className="mb-14">
                <h2 className="display border-b border-ink-line pb-3 text-3xl tracking-punch text-ember">
                  {m.label}
                </h2>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-ink-line">
                      <th className="py-3 pr-4 text-left text-[11px] uppercase tracking-huge text-bone-muted">Date</th>
                      <th className="w-24 py-3 pr-4 text-left text-[11px] uppercase tracking-huge text-bone-muted">H/A</th>
                      <th className="py-3 pr-4 text-left text-[11px] uppercase tracking-huge text-bone-muted">Opponent</th>
                      <th className="py-3 text-right text-[11px] uppercase tracking-huge text-bone-muted">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-line">
                    {monthGroups[m.label].map((g) => {
                      const dow = DOW_LONG[dowOf(g.date)];
                      const isHome = g.type === "home";
                      return (
                        <tr
                          key={g.date}
                          className={`border-l-2 transition-colors ${
                            isHome ? "border-l-ember hover:bg-ink-soft" : "border-l-transparent hover:bg-ink-soft"
                          }`}
                        >
                          <td className="py-4 pr-4">
                            <div className="display text-xl tracking-punch text-bone">{formatDate(g.date)}</div>
                            <div className="mt-0.5 text-xs text-bone-muted">{dow}</div>
                          </td>
                          <td className="py-4 pr-4">
                            {isHome ? (
                              <span className="inline-flex items-center rounded-sm bg-ember px-2 py-0.5 text-[11px] uppercase tracking-huge text-bone">
                                Home
                              </span>
                            ) : (
                              <span className="inline-flex items-center rounded-sm border border-ink-line px-2 py-0.5 text-[11px] uppercase tracking-huge text-bone-muted">
                                Away
                              </span>
                            )}
                          </td>
                          <td className="py-4 pr-4 text-sm text-bone">
                            {isHome ? g.opp : <>@ {g.opp}</>}
                          </td>
                          <td className="py-4 text-right text-sm text-bone-muted">TBD</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            ))}
          </div>
          <p className="mt-4 text-xs uppercase tracking-huge text-bone-muted">
            All home games at East Field · Glens Falls, NY · Game times TBD
          </p>
        </div>

        {/* CALENDAR VIEW */}
        <div className={`schedule-cal ${view === "cal" ? "block" : "hidden"}`}>
          <div className="mt-12">
            {MONTHS.map((m) => {
              const firstDow = new Date(m.year, m.month - 1, 1).getDay();
              const cells: React.ReactNode[] = [];

              // Day-of-week headers
              DOW_SHORT.forEach((d) => {
                cells.push(
                  <div key={`dow-${m.label}-${d}`} className="py-2 text-center text-[11px] font-semibold uppercase tracking-huge text-bone-muted">
                    {d}
                  </div>
                );
              });

              // Leading empty cells before day 1
              for (let i = 0; i < firstDow; i++) {
                cells.push(
                  <div key={`pad-${m.label}-${i}`} className="min-h-[86px] rounded-2xl border border-transparent bg-transparent" />
                );
              }

              // Days
              for (let d = 1; d <= m.days; d++) {
                const key = `${m.year}-${pad(m.month)}-${pad(d)}`;
                const game = gameByDate.get(key);
                const isHome = game?.type === "home";
                const isAway = game?.type === "away";
                cells.push(
                  <div
                    key={key}
                    className={`flex min-h-[86px] flex-col rounded-2xl border p-2.5 ${
                      isHome
                        ? "border-ember bg-ember shadow-[0_4px_18px_rgba(224,74,31,0.4)]"
                        : isAway
                        ? "border-ink-line bg-ink-soft"
                        : "border-ink-line bg-ink-soft"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold leading-none ${
                        isHome ? "text-bone/75" : isAway ? "text-bone/45" : "text-bone"
                      }`}
                    >
                      {d}
                    </span>
                    {game && (
                      <div
                        className={`mt-1 flex flex-1 items-center justify-center text-center font-display text-[clamp(11px,1.3vw,15px)] leading-tight tracking-punch ${
                          isHome ? "text-bone" : "text-bone/75"
                        }`}
                      >
                        {isAway ? `@ ${game.opp}` : game.opp}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={m.label} className="mb-14">
                  <h2 className="display mb-4 border-b border-ink-line pb-2 text-3xl tracking-punch text-ember">
                    {m.label}
                  </h2>
                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                    {cells}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="no-print mt-12 text-sm text-bone-muted">
          Schedule subject to change. <Link href="/contact" className="text-ember hover:underline">Contact the front office</Link> for group ticket coordination.
        </div>
      </div>

      {/* Print-only footer */}
      <div className="print-only-footer">
        <div>All home games at East Field · Glens Falls, NY · Gates open 1 hr before first pitch</div>
        <div><strong>glensfallsdragons.com</strong></div>
        <div>*Schedule subject to change</div>
      </div>
    </>
  );
}

// Print styles — hide nav/footer/toggle, force list-only output with team header.
const PRINT_STYLES = `
  .print-only-header,
  .print-only-footer { display: none; }

  @media print {
    @page { size: letter portrait; margin: 0.5in; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    html, body { background: #fff !important; color: #111 !important; }
    header.sticky, footer, .no-print { display: none !important; }
    .schedule-cal { display: none !important; }
    .schedule-list { display: block !important; }
    .schedule-list table { color: #111 !important; }
    .schedule-list th { color: #555 !important; border-color: #ccc !important; }
    .schedule-list td { color: #111 !important; border-color: #eee !important; }
    .schedule-list h2 { color: #C0181A !important; border-color: #C0181A !important; }
    .schedule-list .display { color: #111 !important; }

    .print-only-header {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0 16px;
      border-bottom: 2px solid #C0181A;
      margin-bottom: 24px;
    }
    .print-only-header img { width: 70px; height: auto; }
    .print-only-header h1 {
      font-family: 'Bebas Neue', Impact, sans-serif;
      font-size: 28px;
      color: #111;
      letter-spacing: 0.04em;
      margin: 0;
    }
    .print-only-header p {
      font-size: 11px;
      color: #555;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-top: 2px;
    }
    .print-only-header .print-url {
      margin-left: auto;
      font-family: 'Bebas Neue', Impact, sans-serif;
      font-size: 14px;
      color: #C0181A;
      letter-spacing: 0.08em;
    }

    .print-only-footer {
      display: block;
      margin-top: 24px;
      padding-top: 12px;
      border-top: 1px solid #ccc;
      font-size: 9px;
      color: #555;
      text-align: center;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .print-only-footer strong { color: #111; }
  }
`;
