import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type SectionTitleProps = Omit<ComponentProps<"h2">, "children"> & {
  icon: LucideIcon;
  title: string;
};

/** Título de seção com ícone. Use no topo de painéis e blocos. */
export const SectionTitle = ({ icon: Icon, title, className, ...props }: SectionTitleProps) => (
  <h2
    className={cn("flex items-center gap-2 text-sm font-semibold text-primary", className)}
    {...props}
  >
    <Icon aria-hidden className="size-icon-sm shrink-0 text-muted" />
    {title}
  </h2>
);
