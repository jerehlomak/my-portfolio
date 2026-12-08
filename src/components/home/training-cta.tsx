import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import type { HomePageData } from "@/sanity/lib/types";

export function TrainingCta({ data }: { data: HomePageData["training"] }) {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 rounded-[2rem] bg-ink p-6 text-white sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:p-14">
          <div>
            <span className="inline-block -rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold text-ink">
              {data.tag}
            </span>
            <h2 className="mt-5 whitespace-pre-line text-4xl font-extrabold leading-tight sm:text-5xl">
              {data.heading}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              {data.body}
            </p>
            <Button
              render={<Link href={data.buttonHref} />}
              nativeButton={false}
              className="mt-8 h-14 w-full rounded-full bg-pop-yellow px-8 text-base font-bold text-ink hover:bg-pop-yellow/90 sm:w-auto"
            >
              {data.buttonLabel}
            </Button>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl bg-ink-soft lg:block">
            <CmsImage image={data.image} fallbackAlt={data.tag} width={900} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
