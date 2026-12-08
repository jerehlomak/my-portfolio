import type { Metadata } from "next";
import { Reveal } from "@/components/site/reveal";
import { PageIntro } from "@/components/site/page-intro";
import { ProjectCard } from "@/components/work/project-card";
import { pageMetadata } from "@/lib/metadata";
import { getProjects, getWorkPage } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWorkPage();
  return pageMetadata(page.seo, "Work", page.intro);
}

export default async function WorkPage() {
  const [page, projects] = await Promise.all([getWorkPage(), getProjects()]);

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <PageIntro tag={page.tag} heading={page.heading} intro={page.intro} />

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
