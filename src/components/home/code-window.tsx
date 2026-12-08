"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { HomePageData } from "@/sanity/lib/types";

const KEYWORDS =
  "public|private|protected|global|with|without|sharing|class|static|return|if|else|for|while|new|void|final|extends|implements|function|const|let|var|import|export|async|await|try|catch|throw|trigger|before|after|insert|update|delete";

// Comment, keyword, custom field (__c), Type name, number. Colours follow this order.
const TOKEN = new RegExp(
  String.raw`(\/\/.*|#.*)|\b(${KEYWORDS})\b|(\b\w+__[a-z]\b)|\b([A-Z][A-Za-z0-9_]*)\b|(\b\d+\b)`,
  "g",
);
const TOKEN_CLASSES = ["italic text-white/45", "text-pop-pink", "text-pop-mint", "text-pop-yellow", "text-sky"];

type Segment = { text: string; className?: string };

function tokenize(source: string): Segment[] {
  const segments: Segment[] = [];
  let last = 0;
  for (const match of source.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) segments.push({ text: source.slice(last, start) });
    const group = match.findIndex((value, i) => i > 0 && value !== undefined) - 1;
    segments.push({ text: match[0], className: TOKEN_CLASSES[group] });
    last = start + match[0].length;
  }
  if (last < source.length) segments.push({ text: source.slice(last) });
  return segments;
}

function Highlighted({ segments, offsets, count }: { segments: Segment[]; offsets: number[]; count: number }) {
  return (
    <>
      {segments.map((segment, i) => {
        const visible = count - offsets[i];
        if (visible <= 0) return null;
        return (
          <span key={i} className={segment.className}>
            {segment.text.slice(0, visible)}
          </span>
        );
      })}
    </>
  );
}

const TYPE_DELAY_MS = 32;
const START_DELAY_MS = 700;

export function CodeWindow({ data }: { data: HomePageData["codeWindow"] }) {
  const code = data.code;
  const segments = useMemo(() => tokenize(code), [code]);
  const offsets = useMemo(
    () => segments.map((_, i) => segments.slice(0, i).reduce((total, segment) => total + segment.text.length, 0)),
    [segments],
  );

  const reduceMotion = useReducedMotion();
  const [typedCount, setCount] = useState(0);
  const [deployTimerDone, setDeployed] = useState(false);
  const count = reduceMotion ? code.length : typedCount;
  const typed = count >= code.length;
  const deployed = reduceMotion || deployTimerDone;

  useEffect(() => {
    if (reduceMotion) return;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= code.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, TYPE_DELAY_MS);
    }, START_DELAY_MS);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [reduceMotion, code.length]);

  useEffect(() => {
    if (!typed || reduceMotion) return;
    const timer = setTimeout(() => setDeployed(true), 1100);
    return () => clearTimeout(timer);
  }, [typed, reduceMotion]);

  return (
    <div
      role="img"
      aria-label={`Animated code sample, ${data.fileName}, followed by passing tests and a successful deploy`}
      className="relative"
    >
      <div
        aria-hidden
        className="overflow-hidden rounded-[1.75rem] bg-[#081c26] text-white shadow-2xl ring-1 ring-white/10"
      >
        <div className="flex items-center gap-4 bg-ink px-5 py-3.5">
          <div className="flex gap-2">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="rounded-lg bg-white/10 px-3 py-1 font-mono text-xs sm:text-sm">{data.fileName}</span>
        </div>

        <div className="grid overflow-x-auto px-5 py-8 font-mono text-xs leading-relaxed sm:px-6 sm:text-sm sm:leading-7">
          <pre className="invisible whitespace-pre [grid-area:1/1]">{code}</pre>
          <pre className="whitespace-pre text-white/90 [grid-area:1/1]">
            <Highlighted segments={segments} offsets={offsets} count={count} />
            {!typed && (
              <span className="ml-px inline-block h-[1.1em] w-[0.5em] translate-y-[0.2em] animate-blink bg-pop-yellow" />
            )}
          </pre>
        </div>

        <div className="min-h-20 border-t border-white/10 px-5 pb-5 pt-2 font-mono text-xs sm:px-6 sm:text-sm">
          <AnimatePresence>
            {typed && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-1"
              >
                <p className="text-white/50">{data.testCommand}</p>
                <p className="text-pop-mint">{data.testResult}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute -top-5 right-3 sm:right-6">
        <div data-hero="float">
          <AnimatePresence>
            {deployed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: 6 }}
                animate={{ opacity: 1, scale: 1, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="rounded-full bg-pop-mint px-5 py-2.5 font-heading text-base font-bold text-ink shadow-lg sm:text-lg"
              >
                {data.deployBadge}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute -bottom-7 left-2 sm:-left-4">
        <div data-hero="float">
          <AnimatePresence>
            {typed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="flex items-center gap-2 rounded-full bg-pop-yellow px-5 py-2.5 font-heading text-base font-bold text-ink shadow-lg sm:text-lg"
              >
                <span className="size-2.5 rounded-full bg-ink" />
                {data.testsBadge}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
