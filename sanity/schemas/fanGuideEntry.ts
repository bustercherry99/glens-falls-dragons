import { defineField, defineType } from "sanity";

export const fanGuideEntry = defineType({
  name: "fanGuideEntry",
  title: "Fan Guide Entry (A–Z)",
  type: "document",
  fields: [
    defineField({ name: "term", title: "Term", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "letter",
      title: "Letter",
      type: "string",
      validation: (r) => r.required().length(1).uppercase(),
      description: "Single uppercase letter A–Z used to group the A–Z fan guide."
    }),
    defineField({ name: "body", title: "Body", type: "text", rows: 3, validation: (r) => r.required() })
  ],
  orderings: [
    { title: "Alphabetical", name: "alpha", by: [{ field: "term", direction: "asc" }] }
  ],
  preview: {
    select: { title: "term", subtitle: "letter" }
  }
});
