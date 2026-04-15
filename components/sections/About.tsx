import { client } from "@/sanity/client";
import { aboutQuery } from "@/sanity/queries";
import type { About } from "@/sanity/types";
import AboutClient from "./AboutClient";

export default async function About() {
  const about: About = await client.fetch(aboutQuery);
  return <AboutClient about={about} />;
}
