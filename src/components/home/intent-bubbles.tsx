"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { bubbleTones } from "@/lib/tones";
import type { HomePageData } from "@/sanity/lib/types";

// Each bubble drifts on its own rhythm so they never move in lockstep.
const drift = [
  { y: -14, rotate: -3, duration: 3.4 },
  { y: -10, rotate: 3, duration: 4.1 },
  { y: -16, rotate: -2, duration: 3.1 },
  { y: -12, rotate: 4, duration: 3.8 },
] as const;

export function IntentBubbles({ data }: { data: HomePageData["intents"] }) {
  const reduce = useReducedMotion();

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
        <h2 className="text-3xl font-extrabold lg:text-4xl">{data.heading}</h2>
        <ul className="grid flex-1 grid-cols-2 gap-3 lg:flex lg:justify-between lg:gap-4">
          {data.items.map((intent, i) => (
            <li key={`${intent.label}-${i}`} className="lg:w-44 xl:w-48">
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.1 }}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, drift[i % drift.length].y, 0], rotate: [0, drift[i % drift.length].rotate, 0] }}
                  transition={{
                    duration: drift[i % drift.length].duration,
                    ease: "easeInOut",
                    repeat: Infinity,
                    delay: i * 0.35,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: -4 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  >
                    <Link
                      href={intent.href}
                      className={cn(
                        "flex h-24 items-center justify-center px-4 text-center font-heading text-lg font-bold leading-tight",
                        "rounded-3xl lg:aspect-square lg:h-auto lg:rounded-full",
                        bubbleTones[intent.tone],
                      )}
                    >
                      {intent.label}
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
