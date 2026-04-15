import { groq } from "next-sanity";

export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    num,
    title,
    description,
    tag,
    order
  }
`;

export const faqQuery = groq`
  *[_type == "faq"] | order(order asc) {
    _id,
    num,
    question,
    answer,
    order
  }
`;
export const testimonialsQuery = groq`
  *[_type == "testimonial"] | order(order asc) {
    _id,
    stars,
    name,
    role,
    quote,
    initials,
    color,
    metric,
    metricLabel,
    order
  }
`;

export const aboutQuery = groq`
  *[_type == "about"][0] {
    _id,
    heading,
    paragraph1,
    paragraph2,
    image
  }
`;

export const statsQuery = groq`
  *[_type == "stat"] | order(order asc) {
    _id,
    num,
    label,
    desc,
    order
  }
`;

export const contactQuery = groq`
  *[_type == "contact"][0] {
    _id,
    heading,
    paragraph,
    trustItems
  }
`;
