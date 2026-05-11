import { defineField, defineType } from "sanity";

export const sponsor = defineType({
  name: "sponsor",
  title: "Sponsor",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Business Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 }
    }),
    defineField({
      name: "tier",
      title: "Tier",
      type: "string",
      options: { list: ["Title", "Presenting", "Gold", "Silver", "Bronze", "Community"] },
      validation: (r) => r.required()
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({ name: "url", title: "Website", type: "url" }),
    defineField({ name: "blurb", title: "Blurb", type: "text", rows: 2 })
  ],
  preview: {
    select: { title: "name", subtitle: "tier", media: "logo" }
  }
});
