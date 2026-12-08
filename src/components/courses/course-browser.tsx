"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { thumbTones } from "@/lib/tones";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/site/cms-image";
import type { CoursesPageData, TutorialCardData } from "@/sanity/lib/types";

const isAll = (category: string) => category.trim().toLowerCase() === "all";

export function CourseBrowser({ page, tutorials }: { page: CoursesPageData; tutorials: TutorialCardData[] }) {
  const [active, setActive] = useState(page.categories[0] ?? "All");
  const visible = tutorials.filter(
    (tutorial) => isAll(active) || tutorial.category.toLowerCase() === active.toLowerCase(),
  );
  const featuredSlug = page.featured.tutorialSlug ?? tutorials[0]?.slug;

  return (
    <>
      <div role="group" aria-label={page.filterLabel} className="mt-8 flex flex-wrap gap-3">
        {page.categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "h-11 rounded-full px-6 font-semibold transition-colors",
              active === category ? "bg-ink text-white" : "bg-white hover:bg-white/80",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-center gap-6 rounded-[2rem] bg-white p-4 shadow-sm sm:p-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] md:gap-10">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink md:aspect-[9/5]">
          <CmsImage image={page.featured.image} fallbackAlt={page.featured.title} width={900} />
        </div>
        <div className="px-1 pb-2 md:pb-0">
          <p className="font-semibold">{page.featured.meta}</p>
          <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">{page.featured.title}</h2>
          <Button
            render={<Link href={featuredSlug ? `/tutorials/${featuredSlug}` : "/tutorials"} />}
            nativeButton={false}
            className="mt-5 h-14 rounded-full bg-pop-pink px-8 text-base font-bold text-ink hover:bg-pop-pink/90"
          >
            {page.featured.buttonLabel}
          </Button>
        </div>
      </div>

      <motion.ul layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((tutorial) => (
            <motion.li
              key={tutorial.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <Link
                href={`/tutorials/${tutorial.slug}`}
                className="block overflow-hidden rounded-3xl bg-white shadow-sm transition-transform hover:-translate-y-1"
              >
                <div
                  className={cn(
                    "relative flex h-40 items-center justify-center font-semibold lg:h-44",
                    thumbTones[tutorial.thumbTone],
                  )}
                >
                  <CmsImage image={tutorial.thumbnail} fallbackAlt={tutorial.title} width={800} />
                </div>
                <div className="p-5">
                  <p className="text-sm font-semibold">
                    {tutorial.category} · {tutorial.duration}
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold">{tutorial.title}</h3>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
