import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "stars",
      title: "Stars",
      type: "number",
      description: "Rating out of 5",
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "e.g. CEO, Strive Digital",
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
    }),
    defineField({
      name: "initials",
      title: "Initials",
      type: "string",
      description: "2 letters shown in avatar e.g. AK",
    }),
    defineField({
      name: "color",
      title: "Avatar Color",
      type: "string",
      description: "Hex color for avatar background e.g. #BF0413",
    }),
    defineField({
      name: "metric",
      title: "Metric",
      type: "string",
      description: "e.g. +240%",
    }),
    defineField({
      name: "metricLabel",
      title: "Metric Label",
      type: "string",
      description: "e.g. Traffic growth",
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
