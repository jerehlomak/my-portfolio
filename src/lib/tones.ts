import type { BubbleTone, CoverColor, DotTone, LaneStyle, ThumbTone } from "@/sanity/lib/types";

/** Maps the colour names editors pick in Sanity to Tailwind classes. */

export const coverColors: Record<CoverColor, string> = {
  yellow: "bg-pop-yellow/50",
  pink: "bg-pop-pink/40",
  mint: "bg-pop-mint/30",
  sky: "bg-sky/40",
  ink: "bg-ink",
};

export const dotColors: Record<DotTone, string> = {
  mint: "bg-pop-mint",
  pink: "bg-pop-pink",
  sky: "bg-sky",
  yellow: "bg-pop-yellow",
};

export const thumbTones: Record<ThumbTone, string> = {
  ink: "bg-ink text-pop-yellow",
  pink: "bg-pop-pink text-ink",
  yellow: "bg-pop-yellow text-ink",
  mint: "bg-pop-mint/30 text-ink",
  sky: "bg-sky/40 text-ink",
};

export const bubbleTones: Record<BubbleTone, string> = {
  ink: "bg-ink text-white",
  pink: "bg-pop-pink text-ink",
  yellow: "bg-pop-yellow text-ink",
  white: "bg-white text-ink",
  mint: "bg-pop-mint text-ink",
};

export const laneStyles: Record<LaneStyle, { card: string; title: string; chip: string; iconBg: string }> = {
  white: { card: "bg-white", title: "text-ink", chip: "bg-pop-yellow text-ink", iconBg: "bg-pop-yellow text-ink" },
  ink: { card: "bg-ink", title: "text-white", chip: "bg-white text-ink", iconBg: "bg-pop-mint text-ink" },
  pink: { card: "bg-pop-pink", title: "text-ink", chip: "bg-white text-ink", iconBg: "bg-ink text-pop-pink" },
  yellow: { card: "bg-pop-yellow", title: "text-ink", chip: "bg-white text-ink", iconBg: "bg-ink text-pop-yellow" },
  mint: { card: "bg-pop-mint", title: "text-ink", chip: "bg-white text-ink", iconBg: "bg-ink text-pop-mint" },
};
