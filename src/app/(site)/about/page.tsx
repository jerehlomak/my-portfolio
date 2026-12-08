import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import { pageMetadata } from "@/lib/metadata";
import { getAboutPage } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  return pageMetadata(page.seo, "About", page.intro);
}

export default async function AboutPage() {
  const page = await getAboutPage();

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <section className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-white shadow-xl sm:aspect-[4/3] lg:aspect-[17/20]">
              <CmsImage image={page.portrait} fallbackAlt={page.heading} width={1000} priority />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="inline-block -rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold">
              {page.tag}
            </span>
            <h1 className="mt-5 whitespace-pre-line text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              {page.heading}
            </h1>
            <p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed">{page.intro}</p>
          </Reveal>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">{page.workTitle}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {page.workAreas.map((area, i) => (
              <li key={`${area.sector}-${i}`}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-3xl bg-white px-6 py-5 shadow-sm">
                    <p className="font-semibold">{area.sector}</p>
                    <p className="font-semibold">{area.projects}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-[2rem] bg-white p-8 shadow-sm lg:p-12">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{page.teach.title}</h2>
              <p className="mt-5 whitespace-pre-line text-lg">{page.teach.body}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-[2rem] bg-ink p-8 text-white lg:p-12">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{page.workWithMe.title}</h2>
              <p className="mt-5 whitespace-pre-line text-lg">{page.workWithMe.body}</p>
              <Button
                render={<Link href={page.workWithMe.buttonHref} />}
                nativeButton={false}
                className="mt-6 h-14 rounded-full bg-pop-pink px-8 text-base font-bold text-ink hover:bg-pop-pink/90"
              >
                {page.workWithMe.buttonLabel}
              </Button>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
