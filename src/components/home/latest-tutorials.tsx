import Link from "next/link";
import { cn } from "@/lib/utils";
import { thumbTones } from "@/lib/tones";
import type { HomePageData } from "@/sanity/lib/types";
import { CmsImage } from "@/components/site/cms-image";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/home/section-heading";

export function LatestTutorials({ data }: { data: HomePageData["latestTutorials"] }) {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={data.title}
          accent="bg-pop-pink"
          blurb={data.blurb}
        />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {data.tutorials.map((tutorial, i) => (
            <li key={tutorial.slug} className={cn(i > 0 && "max-md:hidden")}>
              <Reveal delay={i * 0.08} className="h-full">
                <Link
                  href={`/tutorials/${tutorial.slug}`}
                  className="group block overflow-hidden rounded-3xl bg-white shadow-sm transition-transform hover:-translate-y-1"
                >
                  <div
                    className={cn(
                      "relative flex h-40 items-center justify-center font-heading text-2xl font-extrabold lg:h-44",
                      thumbTones[tutorial.thumbTone],
                    )}
                  >
                    <CmsImage image={tutorial.thumbnail} fallbackAlt={tutorial.title} width={800} />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold">
                      {tutorial.category} · {tutorial.duration}
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold">{tutorial.title}</h3>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
