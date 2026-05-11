import { SponsorMarquee } from "@/components/sections/sponsor-marquee";
import { Hero } from "@/components/sections/hero";
import { NextGameCard } from "@/components/sections/next-game";
import { UpcomingGames } from "@/components/sections/upcoming-games";
import { FeaturedPlayer } from "@/components/sections/featured-player";
import { SponsorBand } from "@/components/sections/sponsor-band";
import { EmailSignup } from "@/components/sections/email-signup";

// HOME — the funnel.
// Sponsor marquee sits above the hero so partners are seen the second the page loads.
// "What's a Dragons Game?" 4-tile section removed pending real 2026 promo calendar.
export default function HomePage() {
  return (
    <>
      <SponsorMarquee />
      <Hero />
      <NextGameCard />
      <UpcomingGames />
      <FeaturedPlayer />
      <SponsorBand />
      <EmailSignup />
    </>
  );
}
