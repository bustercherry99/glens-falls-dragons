"use client";

/**
 * Embedded Sanity Studio at /studio.
 * The CMS owner visits /studio to edit roster, schedule, promo nights, news.
 * No deploy step required for content changes — published writes are live immediately.
 */
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
