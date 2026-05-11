import { defineField, defineType } from "sanity";

export const promoNight = defineType({
  name: "promoNight",
  title: "Promo Night",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required()
    }),
    defineField({ name: "date", title: "Date", type: "datetime", validation: (r) => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          "Fireworks",
          "Giveaway",
          "Theme",
          "Community",
          "Kids",
          "Appreciation",
          "Food & Drink"
        ]
      }
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "image",
      title: "Hero Image",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({
      name: "sponsor",
      title: "Presenting Sponsor",
      type: "reference",
      to: [{ type: "sponsor" }]
    })
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" }
  }
});
