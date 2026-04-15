import { type SchemaTypeDefinition } from "sanity";
import service from "./service";
import faq from "./faq";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [service, faq],
};
