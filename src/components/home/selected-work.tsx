import Link from "next/link";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { ProjectCard } from "@/components/work/project-card";
import type { HomePageData } from "@/sanity/lib/types";

export function SelectedWork({ data }: { data: HomePageData["selectedWork"] }) {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={data.title}
          accent="bg-pop-yellow"
          blurb={data.blurb}
        />
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.projects.map((project, i) => (
            <li key={project.slug} className={cn(i > 2 && "max-md:hidden")}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Link
          href="/work"
          className="mt-5 flex h-14 items-center justify-center rounded-full bg-white font-bold shadow-sm md:hidden"
        >
          {data.seeAllLabel}
        </Link>
      </div>
    </section>
  );
}
