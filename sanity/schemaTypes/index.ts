import { type SchemaTypeDefinition } from "sanity"
import service from "./service"
import faq from "./faq"
import testimonial from "./testmonials"
import about from "./about"
import stat from "./stat"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [service, faq, testimonial, about, stat],
}
