"use client";

import { useEffect, useMemo, useState } from "react";

// SCOREBOOK COMPONENT
// -------------------
// Self-contained client component. State lives in React + auto-saves to
// localStorage so a fan can close the tab and pick the game back up.
// No backend dependency — keeps the prototype shippable today. Later, we can
// post completed scorebooks to a Sanity collection if we want a leaderboard.
//
// Architecture:
//   <Scorebook>
//     <Setup />            — collect teams, date, lineups
//     <ScoreGrid />        — 9 batters x 9 innings, one per team
//       <AtBatCell />      — diamond SVG + outcome label
//       <AtBatPicker />    — modal that records what happened
//     <RewardBanner />     — shows when both teams have 9 innings filled
//
// Saving: "Save Game" downloads a JSON copy + opens the print dialog (browser
// can save as PDF). Cheap, dependency-free, works on iOS Safari.

type Half = "away" | "home";

type Outcome =
  | { kind: "out"; label: string; runs: number }
  | { kind: "hit"; label: string; bases: 1 | 2 | 3 | 4; runs: number }
  | { kind: "walk"; label: string; runs: number }
  | { kind: "error"; label: string; runs: number }
  | { kind: "fc"; label: string; runs: number }
  | { kind: "sac"; label: string; runs: number }
  | { kind: "empty" };

type AtBat = Outcome & { rbi?: number };

type Lineup = string[]; // 9 names, position 1-9 in batting order

type GameState = {
  date: string;
  awayTeam: string;
  homeTeam: string;
  awayLineup: Lineup;
  homeLineup: Lineup;
  // [batterIndex 0-8][inning 0-8] — only 9 innings supported in v1
  away: AtBat[][];
  home: AtBat[][];
};

const EMPTY_LINEUP: Lineup = Array(9).fill("");
const EMPTY_GRID = (): AtBat[][] =>
  Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => ({ kind: "empty" }) as AtBat)
  );

const DEFAULT_STATE: GameState = {
  date: "",
  awayTeam: "Visitors",
  homeTeam: "Glens Falls Dragons",
  awayLineup: [...EMPTY_LINEUP],
  homeLineup: [...EMPTY_LINEUP],
  away: EMPTY_GRID(),
  home: EMPTY_GRID()
};

// Tonight's sponsor reward — swap this block per game night.
// Eventually this should pull from Sanity (a `scorebookReward` document type).
const TONIGHT_REWARD = {
  sponsor: "Hannaford",
  prize: "Free Hot Dog at Concessions",
  redeemAt: "Guest Services, East Field",
  // Code rotates each night — for now, a deterministic stub.
  codePrefix: "DRGN"
};

const STORAGE_KEY = "dragons.scorebook.v1";

export function Scorebook() {
  const [state, setState] = useState<GameState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [activeHalf, setActiveHalf] = useState<Half>("away");
  const [editing, setEditing] = useState<{
    half: Half;
    batter: number;
    inning: number;
  } | null>(null);
  const [showSetup, setShowSetup] = useState(false);

  // Load saved game on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameState;
        setState(parsed);
        if (!parsed.date || !parsed.awayLineup.some(Boolean)) {
          setShowSetup(true);
        }
      } else {
        setShowSetup(true);
      }
    } catch {
      setShowSetup(true);
    }
    setHydrated(true);
  }, []);

  // Auto-save on every change
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage full or disabled — silent fail, fan can still play
    }
  }, [state, hydrated]);

  const isComplete = useMemo(() => gridIsComplete(state), [state]);

  function recordAtBat(half: Half, batter: number, inning: number, ab: AtBat) {
    setState((s) => {
      const next = structuredClone(s);
      const grid = half === "away" ? next.away : next.home;
      grid[batter][inning] = ab;
      return next;
    });
  }

  function clearAtBat(half: Half, batter: number, inning: number) {
    recordAtBat(half, batter, inning, { kind: "empty" });
  }

  function resetGame() {
    if (!confirm("Start a new scorebook? This clears the current game.")) return;
    setState({ ...DEFAULT_STATE, away: EMPTY_GRID(), home: EMPTY_GRID() });
    setShowSetup(true);
  }

  function downloadJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeDate = state.date || new Date().toISOString().slice(0, 10);
    a.download = `dragons-scorebook-${safeDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const lineup = activeHalf === "away" ? state.awayLineup : state.homeLineup;
  const grid = activeHalf === "away" ? state.away : state.home;
  const teamName = activeHalf === "away" ? state.awayTeam : state.homeTeam;

  if (!hydrated) {
    return (
      <div className="mt-12 text-bone-muted">Loading your scorebook…</div>
    );
  }

  return (
    <div className="mt-8">
      {/* Game header */}
      <div className="flex flex-col gap-4 rounded-sm border border-ink-line bg-ink-soft p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-xs uppercase tracking-huge text-bone-muted">
            {state.date || "Pick a date"}
          </p>
          <p className="display text-2xl tracking-punch md:text-3xl">
            <span className="text-bone-muted">{state.awayTeam}</span>{" "}
            <span className="text-ember">@</span>{" "}
            <span>{state.homeTeam}</span>
          </p>
          <p className="text-xs text-bone-muted">
            {totalRuns(state.away)} — {totalRuns(state.home)} · Auto-saving as you tap.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowSetup(true)}
            className="rounded-sm border border-ink-line bg-ink px-3 py-2 text-xs uppercase tracking-huge text-bone hover:border-ember"
          >
            Lineups
          </button>
          <button
            type="button"
            onClick={downloadJson}
            className="rounded-sm border border-ink-line bg-ink px-3 py-2 text-xs uppercase tracking-huge text-bone hover:border-ember"
          >
            Save (.json)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-sm border border-ink-line bg-ink px-3 py-2 text-xs uppercase tracking-huge text-bone hover:border-ember"
          >
            Print / PDF
          </button>
          <button
            type="button"
            onClick={resetGame}
            className="rounded-sm border border-ink-line bg-ink px-3 py-2 text-xs uppercase tracking-huge text-bone-muted hover:border-ember-deep hover:text-ember"
          >
            New Game
          </button>
        </div>
      </div>

      {/* Half-inning toggle */}
      <div className="mt-6 flex gap-1 rounded-sm border border-ink-line bg-ink-soft p-1 text-xs uppercase tracking-huge md:w-fit">
        <button
          type="button"
          onClick={() => setActiveHalf("away")}
          className={`flex-1 rounded-sm px-4 py-2 md:flex-none ${
            activeHalf === "away"
              ? "bg-ember text-ink"
              : "text-bone-muted hover:text-bone"
          }`}
        >
          {state.awayTeam} (Away)
        </button>
        <button
          type="button"
          onClick={() => setActiveHalf("home")}
          className={`flex-1 rounded-sm px-4 py-2 md:flex-none ${
            activeHalf === "home"
              ? "bg-ember text-ink"
              : "text-bone-muted hover:text-bone"
          }`}
        >
          {state.homeTeam} (Home)
        </button>
      </div>

      {/* The score grid */}
      <div className="mt-4 overflow-x-auto rounded-sm border border-ink-line bg-ink-soft">
        <table className="min-w-[860px] w-full border-collapse text-sm">
          <thead>
            <tr className="bg-ink text-bone-muted">
              <th className="sticky left-0 z-10 w-44 border-b border-r border-ink-line bg-ink p-2 text-left text-xs uppercase tracking-huge">
                {teamName}
              </th>
              {Array.from({ length: 9 }).map((_, i) => (
                <th
                  key={i}
                  className="w-20 border-b border-r border-ink-line p-2 text-center text-xs uppercase tracking-huge"
                >
                  {i + 1}
                </th>
              ))}
              <th className="w-12 border-b border-ink-line p-2 text-center text-xs uppercase tracking-huge text-ember">
                R
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 9 }).map((_, batterIdx) => (
              <tr key={batterIdx}>
                <td className="sticky left-0 z-10 border-b border-r border-ink-line bg-ink-soft p-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-bone-muted">{batterIdx + 1}</span>
                    <input
                      type="text"
                      value={lineup[batterIdx]}
                      onChange={(e) => {
                        const v = e.target.value;
                        setState((s) => {
                          const next = structuredClone(s);
                          if (activeHalf === "away") next.awayLineup[batterIdx] = v;
                          else next.homeLineup[batterIdx] = v;
                          return next;
                        });
                      }}
                      placeholder="Batter name"
                      className="w-full bg-transparent text-sm text-bone placeholder:text-bone-muted/50 focus:outline-none"
                    />
                  </div>
                </td>
                {Array.from({ length: 9 }).map((_, inning) => {
                  const ab = grid[batterIdx][inning];
                  return (
                    <td
                      key={inning}
                      className="border-b border-r border-ink-line p-1 align-middle"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({ half: activeHalf, batter: batterIdx, inning })
                        }
                        className="flex w-full items-center justify-center"
                        aria-label={`Edit at-bat for batter ${batterIdx + 1} in inning ${
                          inning + 1
                        }`}
                      >
                        <DiamondCell ab={ab} />
                      </button>
                    </td>
                  );
                })}
                <td className="border-b border-ink-line p-2 text-center font-mono text-ember">
                  {batterRuns(grid[batterIdx])}
                </td>
              </tr>
            ))}
            <tr className="bg-ink/60">
              <td className="sticky left-0 z-10 border-r border-ink-line bg-ink/60 p-2 text-right text-xs uppercase tracking-huge text-bone-muted">
                Inning runs
              </td>
              {Array.from({ length: 9 }).map((_, inning) => (
                <td
                  key={inning}
                  className="border-r border-ink-line p-2 text-center font-mono text-bone"
                >
                  {inningRuns(grid, inning)}
                </td>
              ))}
              <td className="p-2 text-center font-mono text-lg text-ember">
                {totalRuns(grid)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Reward banner */}
      <RewardBanner complete={isComplete} state={state} />

      {/* Modals */}
      {editing && (
        <AtBatPicker
          current={
            (editing.half === "away" ? state.away : state.home)[editing.batter][
              editing.inning
            ]
          }
          onClose={() => setEditing(null)}
          onClear={() => {
            clearAtBat(editing.half, editing.batter, editing.inning);
            setEditing(null);
          }}
          onPick={(ab) => {
            recordAtBat(editing.half, editing.batter, editing.inning, ab);
            setEditing(null);
          }}
        />
      )}

      {showSetup && (
        <SetupModal
          state={state}
          onSave={(next) => {
            setState((s) => ({ ...s, ...next }));
            setShowSetup(false);
          }}
          onClose={() => setShowSetup(false)}
        />
      )}
    </div>
  );
}

// ---------- Diamond Cell ----------

function DiamondCell({ ab }: { ab: AtBat }) {
  const reached = basesReached(ab);
  const scored = ab.kind !== "empty" && ab.runs > 0;
  const stroke = "#1F1F1F";
  const advance = "#E04A1F";

  return (
    <svg viewBox="0 0 60 60" className="h-14 w-14 md:h-16 md:w-16">
      {/* Diamond outline */}
      <polygon
        points="30,8 52,30 30,52 8,30"
        fill={scored ? "#E04A1F22" : "transparent"}
        stroke={stroke}
        strokeWidth="1"
      />
      {/* 1B: home → first */}
      {reached >= 1 && (
        <line x1="30" y1="52" x2="52" y2="30" stroke={advance} strokeWidth="2.5" />
      )}
      {reached >= 2 && (
        <line x1="52" y1="30" x2="30" y2="8" stroke={advance} strokeWidth="2.5" />
      )}
      {reached >= 3 && (
        <line x1="30" y1="8" x2="8" y2="30" stroke={advance} strokeWidth="2.5" />
      )}
      {reached >= 4 && (
        <line x1="8" y1="30" x2="30" y2="52" stroke={advance} strokeWidth="2.5" />
      )}
      {/* Center label */}
      <text
        x="30"
        y="33"
        textAnchor="middle"
        fontSize="11"
        fontFamily="monospace"
        fill={ab.kind === "empty" ? "#3a3a3a" : "#F5F2EC"}
      >
        {ab.kind === "empty" ? "·" : ab.label}
      </text>
    </svg>
  );
}

function basesReached(ab: AtBat): number {
  if (ab.kind === "empty" || ab.kind === "out") return 0;
  if (ab.kind === "hit") return ab.runs > 0 ? 4 : ab.bases;
  if (ab.kind === "walk" || ab.kind === "error" || ab.kind === "fc")
    return ab.runs > 0 ? 4 : 1;
  if (ab.kind === "sac") return ab.runs > 0 ? 4 : 0;
  return 0;
}

// ---------- At-Bat Picker ----------

const HIT_OPTIONS: AtBat[] = [
  { kind: "hit", label: "1B", bases: 1, runs: 0 },
  { kind: "hit", label: "2B", bases: 2, runs: 0 },
  { kind: "hit", label: "3B", bases: 3, runs: 0 },
  { kind: "hit", label: "HR", bases: 4, runs: 1 }
];

const OUT_OPTIONS: AtBat[] = [
  { kind: "out", label: "K", runs: 0 },
  { kind: "out", label: "ꓘ", runs: 0 }, // backwards K = called strikeout
  { kind: "out", label: "GO", runs: 0 },
  { kind: "out", label: "FO", runs: 0 },
  { kind: "out", label: "LO", runs: 0 },
  { kind: "out", label: "PO", runs: 0 },
  { kind: "out", label: "DP", runs: 0 }
];

const REACH_OPTIONS: AtBat[] = [
  { kind: "walk", label: "BB", runs: 0 },
  { kind: "walk", label: "HBP", runs: 0 },
  { kind: "error", label: "E", runs: 0 },
  { kind: "fc", label: "FC", runs: 0 },
  { kind: "sac", label: "SAC", runs: 0 },
  { kind: "sac", label: "SF", runs: 0 }
];

function AtBatPicker({
  current,
  onPick,
  onClear,
  onClose
}: {
  current: AtBat;
  onPick: (ab: AtBat) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const [scored, setScored] = useState(current.kind !== "empty" && current.runs > 0);

  function pick(option: AtBat) {
    onPick({ ...option, runs: scored ? Math.max(option.runs, 1) : option.runs });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 md:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-sm border border-ink-line bg-ink-soft p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink-line pb-3">
          <p className="display text-xl tracking-punch">Record At-Bat</p>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-huge text-bone-muted"
          >
            Close
          </button>
        </div>

        <PickerSection title="Hits">
          <div className="grid grid-cols-4 gap-2">
            {HIT_OPTIONS.map((o) => (
              <PickerButton key={o.label} onClick={() => pick(o)}>
                {o.label}
              </PickerButton>
            ))}
          </div>
        </PickerSection>

        <PickerSection title="Outs">
          <div className="grid grid-cols-4 gap-2">
            {OUT_OPTIONS.map((o, i) => (
              <PickerButton key={i} onClick={() => pick(o)}>
                {o.label}
              </PickerButton>
            ))}
          </div>
        </PickerSection>

        <PickerSection title="Reached / Other">
          <div className="grid grid-cols-3 gap-2">
            {REACH_OPTIONS.map((o, i) => (
              <PickerButton key={i} onClick={() => pick(o)}>
                {o.label}
              </PickerButton>
            ))}
          </div>
        </PickerSection>

        <label className="mt-4 flex items-center gap-2 text-sm text-bone-muted">
          <input
            type="checkbox"
            checked={scored}
            onChange={(e) => setScored(e.target.checked)}
            className="h-4 w-4 accent-ember"
          />
          Runner came around to score
        </label>

        <div className="mt-5 flex justify-between border-t border-ink-line pt-3">
          <button
            type="button"
            onClick={onClear}
            className="text-xs uppercase tracking-huge text-bone-muted hover:text-ember"
          >
            Clear cell
          </button>
          <p className="text-xs text-bone-muted">Tap any outcome to save.</p>
        </div>
      </div>
    </div>
  );
}

function PickerSection({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <p className="text-xs uppercase tracking-huge text-ember">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function PickerButton({
  children,
  onClick
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-sm border border-ink-line bg-ink py-3 text-base font-mono text-bone hover:border-ember hover:bg-ember/10"
    >
      {children}
    </button>
  );
}

// ---------- Setup Modal ----------

function SetupModal({
  state,
  onSave,
  onClose
}: {
  state: GameState;
  onSave: (next: Partial<GameState>) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<GameState>(state);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 md:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-y-auto max-h-[90vh] rounded-sm border border-ink-line bg-ink-soft p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink-line pb-3">
          <p className="display text-xl tracking-punch">Game Setup</p>
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-huge text-bone-muted"
          >
            Close
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Field label="Date">
            <input
              type="date"
              value={draft.date}
              onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              className="w-full bg-ink p-2 text-bone"
            />
          </Field>
          <Field label="Away Team">
            <input
              type="text"
              value={draft.awayTeam}
              onChange={(e) => setDraft({ ...draft, awayTeam: e.target.value })}
              className="w-full bg-ink p-2 text-bone"
            />
          </Field>
          <Field label="Home Team">
            <input
              type="text"
              value={draft.homeTeam}
              onChange={(e) => setDraft({ ...draft, homeTeam: e.target.value })}
              className="w-full bg-ink p-2 text-bone"
            />
          </Field>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <LineupEditor
            label={`${draft.awayTeam} lineup`}
            lineup={draft.awayLineup}
            onChange={(lu) => setDraft({ ...draft, awayLineup: lu })}
          />
          <LineupEditor
            label={`${draft.homeTeam} lineup`}
            lineup={draft.homeLineup}
            onChange={(lu) => setDraft({ ...draft, homeLineup: lu })}
          />
        </div>

        <div className="mt-5 flex justify-end gap-2 border-t border-ink-line pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-ink-line bg-ink px-4 py-2 text-xs uppercase tracking-huge text-bone-muted"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(draft)}
            className="rounded-sm bg-ember px-4 py-2 text-xs uppercase tracking-huge text-ink hover:bg-ember-deep"
          >
            Save Setup
          </button>
        </div>
      </div>
    </div>
  );
}

function LineupEditor({
  label,
  lineup,
  onChange
}: {
  label: string;
  lineup: Lineup;
  onChange: (lu: Lineup) => void;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-huge text-ember">{label}</p>
      <div className="mt-2 flex flex-col gap-1">
        {lineup.map((name, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-6 text-right text-xs text-bone-muted">{i + 1}</span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                const next = [...lineup];
                next[i] = e.target.value;
                onChange(next);
              }}
              placeholder={`Batter ${i + 1}`}
              className="w-full bg-ink p-2 text-sm text-bone"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-huge text-bone-muted">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

// ---------- Reward Banner ----------

function RewardBanner({
  complete,
  state
}: {
  complete: boolean;
  state: GameState;
}) {
  const code = useMemo(() => {
    if (!complete) return "";
    const seed = `${state.date}-${state.awayTeam}-${state.homeTeam}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    return `${TONIGHT_REWARD.codePrefix}-${hash.toString(36).toUpperCase().slice(0, 6)}`;
  }, [complete, state]);

  if (!complete) {
    return (
      <div className="mt-6 rounded-sm border border-dashed border-ink-line bg-ink-soft p-5">
        <p className="text-xs uppercase tracking-huge text-bone-muted">
          Tonight&rsquo;s Reward
        </p>
        <p className="mt-2 text-base text-bone">
          Fill out all 9 innings for both teams to unlock a{" "}
          <span className="text-ember">{TONIGHT_REWARD.prize}</span>, courtesy of{" "}
          <span className="text-ember">{TONIGHT_REWARD.sponsor}</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-sm border border-ember bg-gradient-to-br from-ember/20 to-ember/5 p-6">
      <p className="text-xs uppercase tracking-huge text-ember">Game Complete</p>
      <p className="display mt-2 text-3xl tracking-punch md:text-4xl">
        You scored the whole game.
      </p>
      <p className="mt-3 text-bone">
        Show this code at <strong>{TONIGHT_REWARD.redeemAt}</strong> to claim your{" "}
        <strong className="text-ember">{TONIGHT_REWARD.prize}</strong> from{" "}
        <strong>{TONIGHT_REWARD.sponsor}</strong>.
      </p>
      <p className="mt-4 inline-block rounded-sm border border-ember bg-ink px-5 py-3 font-mono text-2xl tracking-widest text-ember">
        {code}
      </p>
      <p className="mt-3 text-xs text-bone-muted">
        One redemption per fan, per game. Code expires at the final out.
      </p>
    </div>
  );
}

// ---------- Helpers ----------

function batterRuns(row: AtBat[]): number {
  return row.reduce((sum, ab) => sum + (ab.kind === "empty" ? 0 : ab.runs), 0);
}

function inningRuns(grid: AtBat[][], inning: number): number {
  return grid.reduce(
    (sum, row) => sum + (row[inning].kind === "empty" ? 0 : row[inning].runs),
    0
  );
}

function totalRuns(grid: AtBat[][]): number {
  return grid.reduce((sum, row) => sum + batterRuns(row), 0);
}

function gridIsComplete(state: GameState): boolean {
  // "Complete" = every inning column has at least 3 outs recorded for both teams.
  // Loose definition for v1; later we can require pitcher logs, etc.
  function inningHasThreeOuts(grid: AtBat[][], inning: number) {
    const outs = grid.reduce(
      (sum, row) => sum + (row[inning].kind === "out" ? 1 : 0),
      0
    );
    return outs >= 3;
  }
  for (let i = 0; i < 9; i++) {
    if (!inningHasThreeOuts(state.away, i)) return false;
    if (!inningHasThreeOuts(state.home, i)) return false;
  }
  return true;
}
