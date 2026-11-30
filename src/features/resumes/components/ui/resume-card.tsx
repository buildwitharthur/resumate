import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { ResumeAccent } from "@/shared/constants/resume-accents";
import { cn } from "@/shared/lib/cn";
import { ResumeThumbnail } from "./resume-thumbnail";

type ResumeCardProps = {
  title: string;
  description: string;
  /** Com ícone, o card vira uma folha em branco com o ícone no centro (ex.: criar currículo). */
  icon?: LucideIcon;
  /** Cor de destaque usada na miniatura. Padrão: Verde-mate. */
  accent?: ResumeAccent;
  /** Com href o card é um link; sem href, um botão que chama onClick. */
  href?: string;
  onClick?: () => void;
} & Omit<ComponentProps<"button">, "title" | "onClick">;

/** Folha A4 em miniatura + título e descrição embaixo. */
export const ResumeCard = ({
  title,
  description,
  icon: Icon,
  accent = "mate",
  href,
  onClick,
  ...props
}: ResumeCardProps) => {
  const content = (
    <>
      <span
        className={cn(
          "@container block aspect-[210/297] w-full overflow-hidden rounded-sm",
          "transition-[translate,box-shadow,background-color,border-color] duration-(--duration-normal) ease-standard",
          Icon
            ? "flex items-center justify-center border border-dashed border-strong group-hover:border-brand group-hover:bg-brand-subtle"
            : "bg-resume-page shadow-paper ring-1 ring-resume-divider group-hover:-translate-y-1 group-hover:shadow-lg group-active:translate-y-0",
        )}
      >
        {Icon ? (
          <span className="sk-enamel flex size-11 items-center justify-center rounded-full text-on-sidebar shadow-sk-coin">
            <Icon aria-hidden className="size-icon-lg" strokeWidth={2} />
          </span>
        ) : (
          <ResumeThumbnail accent={accent} />
        )}
      </span>

      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-sm font-semibold text-primary">{title}</span>
        <span className="truncate text-xs text-muted">{description}</span>
      </span>
    </>
  );

  const className = "group flex w-full flex-col gap-3 rounded-md text-left";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      {...props}
      onClick={onClick}
      className={cn(className, "cursor-pointer")}
    >
      {content}
    </button>
  );
};
