"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { CodeWindow } from "@/components/home/code-window";
import type { HomePageData } from "@/sanity/lib/types";

gsap.registerPlugin(useGSAP);

export function Hero({ data }: { data: HomePageData }) {
  const { hero } = data;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero='in']", {
          opacity: 0,
          y: 36,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
        });
        gsap.from("[data-hero='highlight']", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.6,
          delay: 0.55,
          ease: "power3.out",
        });
        gsap.from("[data-hero='portrait']", {
          scale: 0.85,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.6)",
        });
        gsap.to("[data-hero='float']", {
          y: -10,
          duration: 2.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.4,
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <span
            data-hero="in"
            className="inline-block -rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold"
          >
            {hero.tag}
          </span>
          <h1 data-hero="in" className="mt-5 text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            {hero.headlineLine1}
            <br />
            {hero.headlineLine2}
            <br />
            {hero.headlinePrefix}{" "}
            <span className="relative inline-block px-2">
              <span
                data-hero="highlight"
                aria-hidden
                className="absolute inset-0 z-0 rounded-xl bg-pop-yellow"
              />
              <span className="relative">{hero.highlight}</span>
            </span>
          </h1>
          <p data-hero="in" className="mt-6 max-w-lg text-lg leading-relaxed">
            {hero.description}
          </p>
          <div data-hero="in" className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<Link href={hero.primaryCta.href} />}
              nativeButton={false}
              className="h-14 rounded-full bg-pop-pink px-8 text-base font-bold text-ink hover:bg-pop-pink/90"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              render={<Link href={hero.secondaryCta.href} />}
              nativeButton={false}
              className="h-14 rounded-full bg-white px-8 text-base font-bold text-ink hover:bg-white/90"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div data-hero="portrait" className="mx-auto w-full max-w-xl pb-8 pt-5 lg:max-w-none">
          <CodeWindow data={data.codeWindow} />
        </div>
      </div>
    </section>
  );
}
