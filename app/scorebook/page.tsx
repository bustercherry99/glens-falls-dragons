import type { Metadata } from "next";
import { Scorebook } from "@/components/scorebook/scorebook";

export const metadata: Metadata = {
  title: "Virtual Scorebook",
  description:
    "Keep score of every Dragons game from your phone or tablet. Old-school baseball scoring, brand-new tech. Finish a full game and unlock a sponsor reward."
};

// SCOREBOOK — fan-facing virtual scorekeeping page.
// Reachable via QR code printed on tickets and via /scorebook on the web.
// Designed mobile-first (one-hand use in the stands), scales up to tablet.
//
// Reward hook: when a fan fills in all 9 innings for both teams, the "Complete Game"
// state unlocks a redeemable code tied to a rotating sponsor (free hot dog, merch
// discount, etc.). Sponsor + reward are pulled from a config block at the bottom of
// scorebook.tsx — swap them per night.
export default function ScorebookPage() {
  return (
    <div className="container py-10 md:py-16">
      <div className="flex flex-col gap-3 border-b border-ink-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-huge text-ember">Fan Tools</p>
          <h1 className="display mt-2 text-5xl tracking-punch md:text-7xl">
            Virtual Scorebook
          </h1>
          <p className="mt-3 max-w-2xl text-base text-bone-muted md:text-lg">
            Keep score the old way, on a brand-new tablet. Tap each at-bat, watch the
            diamond fill in, save your game when the last out drops. Finish a full
            scorebook and unlock tonight&rsquo;s sponsor reward at Guest Services.
          </p>
        </div>
      </div>

      <Scorebook />
    </div>
  );
}
