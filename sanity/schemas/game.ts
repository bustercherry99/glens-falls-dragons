import { defineField, defineType } from "sanity";

export const game = defineType({
  name: "game",
  title: "Game",
  type: "document",
  fields: [
    defineField({ name: "date", title: "Date & Time", type: "datetime", validation: (r) => r.required() }),
    defineField({ name: "opponent", title: "Opponent", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "isHome",
      title: "Home Game?",
      type: "boolean",
      initialValue: true,
      validation: (r) => r.required()
    }),
    defineField({ name: "venue", title: "Venue", type: "string", description: "East Field, or away ballpark." }),
    defineField({
      name: "promoNight",
      title: "Promo Night",
      type: "reference",
      to: [{ type: "promoNight" }],
      description: "Optional — tag home games with a theme night."
    }),
    defineField({ name: "ticketUrl", title: "Ticket URL (Etix)", type: "url" }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["scheduled", "final", "postponed", "cancelled"] },
      initialValue: "scheduled"
    }),
    defineField({ name: "result", title: "Result", type: "string", description: "e.g. W 6-3. Only when final." }),
    defineField({ name: "recapUrl", title: "Recap URL", type: "url" })
  ],
  preview: {
    select: { date: "date", opponent: "opponent", isHome: "isHome" },
    prepare({ date, opponent, isHome }) {
      const d = date ? new Date(date).toLocaleDateString() : "";
      return {
        title: `${d} · ${isHome ? "vs." : "at"} ${opponent ?? "TBD"}`
      };
    }
  }
});
