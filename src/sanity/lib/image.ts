import type { Img } from "@/sanity/lib/types";

/**
 * Sizes a Sanity CDN image through its URL parameters. Local files (the built-in fallbacks)
 * and SVGs are returned untouched.
 */
export function imageUrl(image: Img | undefined, width = 1200): string | undefined {
  if (!image?.url) return undefined;
  if (!image.url.includes("cdn.sanity.io") || image.url.endsWith(".svg")) return image.url;
  return `${image.url}?w=${width}&auto=format&q=80`;
}
