import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { coverColors } from "@/lib/tones";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import { getProject, getProjects, getWorkPage } from "@/sanity/lib/data";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.outcome || project.blurb };
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const [project, projects, page] = await Promise.all([getProject(slug), getProjects(), getWorkPage()]);
  if (!project) notFound();

  const labels = page.caseStudy;
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  const facts = [
    { label: labels.roleLabel, value: project.role },
    { label: labels.timelineLabel, value: project.timeline },
    { label: labels.stackLabel, value: project.stack },
  ].filter((fact) => fact.value);

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-pop-pink"
        >
          <ArrowLeft className="size-4" /> {labels.backLabel}
        </Link>

        <Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.tags.map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-heading text-sm font-bold",
                  i === 0 ? "-rotate-2 bg-pop-yellow" : "rotate-1 bg-white",
                )}
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">{project.outcome || project.blurb}</p>
        </Reveal>

        <Reveal className="mt-10">
          <div
            className={cn(
              "relative aspect-video overflow-hidden rounded-[2rem] shadow-xl",
              coverColors[project.coverColor],
            )}
          >
            <CmsImage
              image={project.heroImage ?? project.image}
              fallbackAlt={`${project.title} project illustration`}
              width={1600}
              priority
            />
          </div>
        </Reveal>

        {facts.length > 0 && (
          <dl className="mt-6 grid gap-4 md:grid-cols-3">
            {facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 0.06}>
                <div className="rounded-3xl bg-white px-6 py-5 shadow-sm">
                  <dt className="font-bold">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        )}

        {(project.challenge || project.solution) && (
          <section className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {project.challenge && (
              <div>
                <h2 className="text-3xl font-extrabold sm:text-4xl">{labels.challengeTitle}</h2>
                <p className="mt-4 whitespace-pre-line text-lg">{project.challenge}</p>
              </div>
            )}
            {project.solution && (
              <div>
                <h2 className="text-3xl font-extrabold sm:text-4xl">{labels.solutionTitle}</h2>
                <p className="mt-4 whitespace-pre-line text-lg">{project.solution}</p>
              </div>
            )}
          </section>
        )}

        {project.screens.length > 0 && (
          <section className="mt-10 grid gap-5 md:grid-cols-2">
            {project.screens.map((screen, i) => (
              <Reveal key={`${screen.url}-${i}`} delay={i * 0.08}>
                <div className="relative h-56 overflow-hidden rounded-[2rem] bg-white sm:h-72 lg:h-80">
                  <CmsImage image={screen} fallbackAlt={`${project.title} screen ${i + 1}`} width={1200} />
                </div>
              </Reveal>
            ))}
          </section>
        )}

        {next && (
          <Reveal className="mt-12">
            <div className="flex flex-col items-start gap-5 rounded-[2rem] bg-ink p-6 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
              <p className="flex items-center gap-3 font-heading text-3xl font-extrabold sm:text-4xl">
                {labels.nextLabel} {next.title} <ArrowRight className="size-8 shrink-0" />
              </p>
              <Button
                render={<Link href={`/work/${next.slug}`} />}
                nativeButton={false}
                className="h-14 rounded-full bg-pop-yellow px-8 text-base font-bold text-ink hover:bg-pop-yellow/90"
              >
                {labels.nextButtonLabel}
              </Button>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
