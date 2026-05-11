import { defineField, defineType } from "sanity";

export const staffMember = defineType({
  name: "staffMember",
  title: "Staff Member",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({
      name: "group",
      title: "Group",
      type: "string",
      options: { list: ["Ownership", "Front Office", "Coaches", "Interns"] }
    }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 0 })
  ],
  preview: {
    select: { title: "name", subtitle: "title", media: "photo" }
  }
});
