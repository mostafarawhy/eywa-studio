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
