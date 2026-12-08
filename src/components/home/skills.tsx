import { BadgeCheck, Cloud, Code, GraduationCap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { laneStyles } from "@/lib/tones";
import type { HomePageData, LaneIcon } from "@/sanity/lib/types";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { SkillChip } from "@/components/home/skill-chip";

const icons: Record<LaneIcon, LucideIcon> = {
  cloud: Cloud,
  code: Code,
  graduation: GraduationCap,
};

export function Skills({ data }: { data: HomePageData["skills"] }) {
  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title={data.title}
          accent="bg-pop-mint"
          blurb={data.blurb}
        />

        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {data.lanes.map((lane, i) => {
            const style = laneStyles[lane.style];
            const Icon = icons[lane.icon];
            return (
              <li key={`${lane.label}-${i}`}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className={cn("h-full rounded-[2rem] p-6 shadow-sm sm:p-8", style.card)}>
                    <div className="flex items-center gap-3">
                      <span className={cn("flex size-11 items-center justify-center rounded-full", style.iconBg)}>
                        <Icon className="size-5" />
                      </span>
                      <h3 className={cn("text-2xl font-extrabold sm:text-3xl", style.title)}>{lane.label}</h3>
                    </div>

                    {lane.highlight && (
                      <p className="mt-5 flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white">
                        <BadgeCheck className="size-5 shrink-0 text-pop-mint" />
                        {lane.highlight}
                      </p>
                    )}

                    <ul className="mt-5 flex flex-wrap gap-2.5">
                      {lane.items.map((item, j) => (
                        <SkillChip key={item} label={item} index={j + i * 3} className={style.chip} />
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
