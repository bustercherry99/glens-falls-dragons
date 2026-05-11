import { defineField, defineType } from "sanity";

// Singleton — controls home-page features that editors can rotate without code.
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "featuredPlayer",
      title: "Featured Player (home)",
      type: "reference",
      to: [{ type: "player" }]
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline Override",
      type: "string",
      description: "Optional. If empty, uses the default headline in components/sections/hero.tsx."
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero Video URL",
      type: "url",
      description: "Direct MP4 or HLS link. Autoplays muted. Keep under 10MB for mobile."
    }),
    defineField({
      name: "announcementBar",
      title: "Announcement Bar",
      type: "string",
      description: "Optional. A one-line site-wide banner (e.g. 'Season Tickets on Sale Now')."
    }),
    defineField({
      name: "announcementBarHref",
      title: "Announcement Bar Link",
      type: "url"
    })
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" })
  }
});
