import { defineField, defineType } from "sanity"

export default defineType({
  name: "stat",
  title: "Stat",
  type: "document",
  fields: [
    defineField({ name: "num", title: "Number", type: "string", description: "e.g. 120+" }),
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "string" }),
    defineField({ name: "order", title: "Order", type: "number" }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
})
