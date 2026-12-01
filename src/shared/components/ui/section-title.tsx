import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type SectionTitleProps = Omit<ComponentProps<"div">, "children"> & {
  icon: LucideIcon;
  title: string;
  /** Uma linha curta dizendo o que entra na seção. */
  description?: string;
};

/** Título de seção com ícone. Use no topo de painéis e blocos. */
export const SectionTitle = ({
  icon: Icon,
  title,
  description,
  className,
  ...props
}: SectionTitleProps) => (
  <div className={cn("flex flex-col gap-1", className)} {...props}>
    <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
      <Icon aria-hidden className="size-icon-sm shrink-0 text-brand" />
      {title}
    </h2>
    {/* pl-6: alinha a descrição com o texto do título (ícone 16 px + gap 8 px). */}
    {description && <p className="pl-6 text-xs text-muted">{description}</p>}
  </div>
);
