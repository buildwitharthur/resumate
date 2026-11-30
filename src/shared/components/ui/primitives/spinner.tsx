import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Indicador de carregamento. Decorativo: quem usa informa o estado (ex.: aria-busy). */
export const Spinner = ({ className, ...props }: ComponentProps<typeof LoaderCircle>) => (
  <LoaderCircle aria-hidden className={cn("size-icon-sm animate-spin", className)} {...props} />
);
