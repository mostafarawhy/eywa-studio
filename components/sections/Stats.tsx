import { client } from "@/sanity/client";
import { statsQuery } from "@/sanity/queries";
import type { Stat } from "@/sanity/types";
import StatsClient from "./StatsClient";

export default async function Stats() {
  const stats: Stat[] = await client.fetch(statsQuery);
  return <StatsClient stats={stats} />;
}
