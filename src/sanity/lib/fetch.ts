import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";

/** Tag the Sanity webhook revalidates (see /api/revalidate). */
export const SANITY_TAG = "sanity";

/**
 * Cached Sanity query. Returns null when Sanity isn't configured or the query matched nothing,
 * so callers can fall back to the built-in content.
 */
export async function sanityFetch<T>(query: string, params: Record<string, string> = {}): Promise<T | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(SANITY_TAG);

  if (!isSanityConfigured) return null;

  try {
    return (await client.fetch<T | null>(query, params)) ?? null;
  } catch (error) {
    console.error("Sanity fetch failed, using built-in content.", error);
    return null;
  }
}
