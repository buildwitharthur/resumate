import { getResumeAccentStyle, type ResumeAccent } from "@/shared/constants/resume-accents";

/*
 * Larguras das linhas de texto de cada seção. Variam para a folha parecer
 * texto de verdade, não uma grade.
 */
const sections = [
  ["w-[94%]", "w-[86%]", "w-[72%]"],
  ["w-[90%]", "w-[96%]", "w-[64%]"],
  ["w-[82%]", "w-[58%]"],
];

type ResumeThumbnailProps = {
  accent: ResumeAccent;
};

/**
 * Miniatura abstrata de um currículo: nome, título, divisória e seções,
 * na cor de destaque escolhida. Escala com a largura da folha (unidades cqw).
 * Puramente decorativa — o título do card já nomeia o currículo.
 */
export const ResumeThumbnail = ({ accent }: ResumeThumbnailProps) => {
  return (
    <div
      aria-hidden
      style={getResumeAccentStyle(accent)}
      className="flex size-full flex-col gap-[6cqw] p-[11cqw]"
    >
      <div className="flex flex-col gap-[2.5cqw]">
        <span className="h-[5cqw] w-[58%] rounded-[1cqw] bg-resume-accent" />
        <span className="h-[2.4cqw] w-[38%] rounded-full bg-resume-secondary/35" />
      </div>

      <span className="h-[0.6cqw] w-full bg-resume-accent/25" />

      {sections.map((lines, index) => (
        <div key={index} className="flex flex-col gap-[2.2cqw]">
          <span className="mb-[0.8cqw] h-[2.8cqw] w-[30%] rounded-full bg-resume-accent" />
          {lines.map((width, line) => (
            <span key={line} className={`h-[1.8cqw] rounded-full bg-resume-divider ${width}`} />
          ))}
        </div>
      ))}
    </div>
  );
};
