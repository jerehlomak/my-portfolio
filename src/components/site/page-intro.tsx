import { Reveal } from "@/components/site/reveal";

/** The yellow tag, big headline and intro paragraph that open most pages. */
export function PageIntro({ tag, heading, intro }: { tag: string; heading: string; intro?: string }) {
  return (
    <Reveal>
      <span className="inline-block -rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold">
        {tag}
      </span>
      <h1 className="mt-5 whitespace-pre-line text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
        {heading}
      </h1>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
    </Reveal>
  );
}
