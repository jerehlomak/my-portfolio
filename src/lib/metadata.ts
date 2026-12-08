import type { Metadata } from "next";
import type { Seo } from "@/sanity/lib/types";

/** Page title/description: the editor's SEO fields win, otherwise the page's own heading and intro. */
export function pageMetadata(seo: Seo | undefined, fallbackTitle: string, fallbackDescription?: string): Metadata {
  return {
    title: seo?.title || fallbackTitle,
    description: seo?.description || fallbackDescription,
  };
}
