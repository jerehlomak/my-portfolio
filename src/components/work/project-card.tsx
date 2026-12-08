import Link from "next/link";
import { cn } from "@/lib/utils";
import { coverColors, dotColors } from "@/lib/tones";
import { CmsImage } from "@/components/site/cms-image";
import type { ProjectCardData } from "@/sanity/lib/types";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full rounded-3xl bg-white p-3 shadow-sm transition-transform hover:-translate-y-1"
    >
      <div className={cn("relative aspect-video overflow-hidden rounded-2xl", coverColors[project.coverColor])}>
        <CmsImage
          image={project.image}
          fallbackAlt={`${project.title} project illustration`}
          width={900}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="px-2 pb-3 pt-4">
        <p className="flex items-center gap-2 text-xs font-semibold">
          <span className={cn("size-2 rounded-full", dotColors[project.dot])} />
          {project.tags.join(" · ")}
        </p>
        <h3 className="mt-1 text-2xl font-extrabold">{project.title}</h3>
        <p className="mt-1 text-sm text-ink/70">{project.blurb}</p>
      </div>
    </Link>
  );
}
