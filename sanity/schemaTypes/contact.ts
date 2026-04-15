import { defineField, defineType } from "sanity"

export default defineType({
  name: "contact",
  title: "Contact",
  type: "document",
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "paragraph", title: "Paragraph", type: "text" }),
    defineField({
      name: "trustItems",
      title: "Trust Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "icon", title: "Icon", type: "string", description: "Emoji icon e.g. ✉" }),
            defineField({ name: "text", title: "Text", type: "string" }),
          ],
        },
      ],
    }),
  ],
})
