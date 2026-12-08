import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { IntentBubbles } from "@/components/home/intent-bubbles";
import { SelectedWork } from "@/components/home/selected-work";
import { Skills } from "@/components/home/skills";
import { LatestTutorials } from "@/components/home/latest-tutorials";
import { TrainingCta } from "@/components/home/training-cta";
import { Newsletter } from "@/components/home/newsletter";
import { getHomePage } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getHomePage();
  // Falls back to the site-wide title and description from the root layout.
  return { title: seo?.title ? { absolute: seo.title } : undefined, description: seo?.description };
}

export default async function Home() {
  const page = await getHomePage();
  return (
    <>
      <Hero data={page} />
      <IntentBubbles data={page.intents} />
      <SelectedWork data={page.selectedWork} />
      <Skills data={page.skills} />
      <LatestTutorials data={page.latestTutorials} />
      <TrainingCta data={page.training} />
      <Newsletter data={page.newsletter} />
    </>
  );
}
