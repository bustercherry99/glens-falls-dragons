import { defineField, defineType } from "sanity";

export const player = defineType({
  name: "player",
  title: "Player",
  type: "document",
  fields: [
    defineField({ name: "fullName", title: "Full Name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "fullName", maxLength: 96 },
      validation: (r) => r.required()
    }),
    defineField({ name: "number", title: "Jersey #", type: "number" }),
    defineField({
      name: "position",
      title: "Position",
      type: "string",
      options: { list: ["P", "C", "1B", "2B", "3B", "SS", "OF", "DH", "UT"] }
    }),
    defineField({ name: "bats", title: "Bats", type: "string", options: { list: ["R", "L", "S"] } }),
    defineField({ name: "throws", title: "Throws", type: "string", options: { list: ["R", "L"] } }),
    defineField({ name: "college", title: "College", type: "string" }),
    defineField({ name: "hometown", title: "Hometown", type: "string" }),
    defineField({ name: "classYear", title: "Class Year", type: "string" }),
    defineField({
      name: "headshot",
      title: "Headshot",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({
      name: "actionPhoto",
      title: "Action Photo",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({ name: "bio", title: "Bio", type: "text", rows: 4 }),
    defineField({
      name: "socials",
      title: "Socials",
      type: "object",
      fields: [
        { name: "instagram", type: "url", title: "Instagram" },
        { name: "twitter", type: "url", title: "Twitter / X" }
      ]
    }),
    defineField({
      name: "season",
      title: "Season",
      type: "string",
      description: "e.g. 2026",
      validation: (r) => r.required()
    }),
    defineField({ name: "isFeatured", title: "Feature on home page?", type: "boolean", initialValue: false })
  ],
  preview: {
    select: { title: "fullName", subtitle: "position", media: "headshot" }
  }
});
