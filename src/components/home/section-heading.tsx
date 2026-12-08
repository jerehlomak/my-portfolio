import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  blurb,
  accent,
}: {
  title: string;
  blurb?: string;
  accent: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className={cn("h-9 w-2 rounded-full", accent)} />
        <h2 className="text-4xl font-extrabold lg:text-5xl">{title}</h2>
      </div>
      {blurb && <p className="mt-3 max-w-md">{blurb}</p>}
    </div>
  );
}
