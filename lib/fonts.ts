import { Bebas_Neue, Inter } from "next/font/google";

// Condensed display sans for headlines — Bananas/MiLB energy.
export const displayFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap"
});

// Clean geometric sans for body copy.
export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});
