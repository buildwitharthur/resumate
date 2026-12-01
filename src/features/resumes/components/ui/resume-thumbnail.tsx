import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/**
 * Gerador pseudoaleatório com semente (FNV-1a + mulberry32).
 * Mesma semente → mesmas larguras no servidor e no cliente (sem erro de hidratação).
 */
const createRandom = (seed: string) => {
  let state = [...seed].reduce(
    (hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619),
    2166136261,
  );

  return (min: number, max: number) => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const unit = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return Math.round(min + unit * (max - min));
  };
};

/** Tons de linha: nome e títulos em tinta, texto corrido em cinza claro. */
const tones = {
  ink: "h-[1.4cqw] bg-resume-primary",
  bold: "h-[1.2cqw] bg-resume-primary/75",
  text: "h-[1cqw] bg-resume-secondary/30",
} as const;

type Tone = keyof typeof tones;

const Line = ({ width, tone = "text" }: { width: number; tone?: Tone }) => (
  <span
    className={cn("block shrink-0 rounded-full", tones[tone])}
    style={{ width: `${width}%` }}
  />
);

/** Título centralizado + régua, como as seções do template ATS. */
const Section = ({ titleWidth, children }: { titleWidth: number; children: ReactNode }) => (
  <div className="flex flex-col">
    <span className="flex justify-center">
      <Line width={titleWidth} tone="ink" />
    </span>
    <span className="mt-[1.2cqw] block h-[0.25cqw] w-full bg-resume-divider" />
    <div className="mt-[2cqw] flex flex-col gap-[1.3cqw]">{children}</div>
  </div>
);

type ResumeThumbnailProps = {
  /** Ex.: id do currículo. Cada semente desenha uma folha diferente, sempre a mesma. */
  seed: string;
};

/**
 * Miniatura do currículo no mesmo desenho do template ATS: nome e contatos
 * centralizados, seções com título e régua. O conteúdo varia pela semente.
 * Escala com a largura da folha (unidades cqw). Puramente decorativa.
 */
export const ResumeThumbnail = ({ seed }: ResumeThumbnailProps) => {
  const random = createRandom(seed);
  const experiences = Array.from({ length: random(2, 3) }, () => ({
    title: random(55, 78),
    company: random(22, 40),
    bullets: Array.from({ length: random(2, 3) }, () => random(68, 98)),
  }));
  const educations = Array.from({ length: random(1, 2) }, () => ({
    title: random(48, 70),
    course: random(30, 52),
    status: random(38, 58),
  }));

  return (
    <div aria-hidden className="flex size-full flex-col gap-[4.5cqw] px-[8cqw] pt-[8cqw]">
      <div className="flex flex-col items-center gap-[1.6cqw]">
        <span className="block h-[3.4cqw] rounded-[0.8cqw] bg-resume-primary" style={{ width: `${random(42, 56)}%` }} />
        <Line width={random(28, 40)} tone="bold" />
        <Line width={random(52, 64)} />
      </div>

      <Section titleWidth={14}>
        <Line width={100} />
        <Line width={random(92, 100)} />
        <Line width={random(45, 75)} />
      </Section>

      <Section titleWidth={34}>
        {experiences.map((experience, index) => (
          <div key={index} className="flex flex-col gap-[1.3cqw] not-first:mt-[1.2cqw]">
            <Line width={experience.title} tone="ink" />
            <Line width={experience.company} tone="bold" />
            {experience.bullets.map((width, bullet) => (
              <Line key={bullet} width={width} />
            ))}
          </div>
        ))}
      </Section>

      <Section titleWidth={30}>
        {educations.map((education, index) => (
          <div key={index} className="flex flex-col gap-[1.3cqw] not-first:mt-[1.2cqw]">
            <Line width={education.title} tone="bold" />
            <Line width={education.course} />
            <Line width={education.status} />
          </div>
        ))}
      </Section>

      <Section titleWidth={40}>
        <Line width={random(70, 95)} />
        <Line width={random(55, 85)} />
      </Section>
    </div>
  );
};
