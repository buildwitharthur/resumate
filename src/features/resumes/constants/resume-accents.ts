import type { CSSProperties } from "react";

/** Cores de destaque disponíveis para o currículo (tokens --color-resume-accent-* em globals.css). */
export const resumeAccents = [
  "graphite",
  "mate",
  "navy",
  "petrol",
  "plum",
  "wine",
  "terracotta",
  "mustard",
] as const;

export type ResumeAccent = (typeof resumeAccents)[number];

/** Define --resume-accent para que `text-resume-accent`, `bg-resume-accent` etc. usem a cor escolhida. */
export const getResumeAccentStyle = (accent: ResumeAccent) =>
  ({ "--resume-accent": `var(--color-resume-accent-${accent})` }) as CSSProperties;
