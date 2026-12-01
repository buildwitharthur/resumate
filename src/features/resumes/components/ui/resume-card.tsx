import { Plus } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { ResumeThumbnail } from "./resume-thumbnail";

/** Proporção A4 e cantos de papel, compartilhados pela folha e pelo encaixe. */
const sheetShape = "aspect-[210/297] w-full rounded-[3px]";

type CaptionProps = {
  title: string;
  description: string;
};

const Caption = ({ title, description }: CaptionProps) => (
  <span className="flex min-w-0 flex-col gap-0.5 px-0.5">
    <span className="truncate text-sm font-semibold text-primary">{title}</span>
    <span className="truncate text-xs text-muted">{description}</span>
  </span>
);

type ResumeCardProps = CaptionProps & {
  href: string;
  /** Semente da miniatura (ex.: id): cada currículo ganha sempre a mesma folha. */
  seed: string;
};

/**
 * Folha A4 apoiada na mesa. No hover ela sobe e uma segunda folha
 * aparece por baixo, levemente girada — uma pilha de papel.
 */
export const ResumeCard = ({ href, seed, title, description }: ResumeCardProps) => (
  <Link href={href} className="group flex w-full flex-col gap-3 rounded-md outline-offset-4">
    <span className="relative block">
      {/* Folha de baixo: só aparece no hover. */}
      <span
        aria-hidden
        className={cn(
          sheetShape,
          "absolute inset-0 origin-bottom-left bg-(--palette-neutral-100) opacity-0 shadow-paper",
          "transition-[opacity,rotate,translate] duration-(--duration-slow) ease-standard",
          "group-hover:translate-x-[2%] group-hover:rotate-[3deg] group-hover:opacity-100",
          "group-focus-visible:translate-x-[2%] group-focus-visible:rotate-[3deg] group-focus-visible:opacity-100",
        )}
      />
      <span
        className={cn(
          sheetShape,
          "@container relative block overflow-hidden bg-resume-page shadow-paper",
          "transition-[translate,box-shadow] duration-(--duration-slow) ease-standard",
          "group-hover:-translate-y-1.5 group-hover:shadow-paper-lift",
          "group-focus-visible:-translate-y-1.5 group-focus-visible:shadow-paper-lift",
          "group-active:translate-y-0 group-active:duration-(--duration-fast)",
        )}
      >
        <ResumeThumbnail seed={seed} />
      </span>
    </span>

    <Caption title={title} description={description} />
  </Link>
);

/**
 * Encaixe vazio na mesa, onde entra uma folha nova. O botão esmaltado
 * cresce no hover e afunda ao pressionar. Repassa as props para servir
 * de trigger com asChild (ex.: DialogTrigger).
 */
export const NewResumeCard = ({ className, ...props }: ComponentProps<"button">) => (
  <button
    type="button"
    {...props}
    className={cn("group flex w-full cursor-pointer flex-col gap-3 rounded-md text-left outline-offset-4", className)}
  >
    <span
      className={cn(
        sheetShape,
        "sk-slot flex items-center justify-center transition-[background-color] duration-(--duration-normal)",
        "group-hover:bg-brand-subtle",
      )}
    >
      <span
        className={cn(
          "sk-enamel flex size-12 items-center justify-center rounded-full text-on-sidebar shadow-sk-coin",
          "transition-[scale] duration-(--duration-normal) ease-standard",
          "group-hover:scale-110 group-active:scale-95 group-active:duration-(--duration-instant)",
        )}
      >
        <Plus aria-hidden className="size-icon-lg" strokeWidth={2.25} />
      </span>
    </span>

    <Caption title="Criar currículo" description="Comece do zero" />
  </button>
);
