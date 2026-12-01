import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { inputClassName } from "./input";

/** Cresce com o conteúdo (field-sizing) a partir de 4 linhas; o usuário ainda pode redimensionar. */
export const Textarea = ({ className, ...props }: ComponentProps<"textarea">) => (
  <textarea
    className={cn(
      inputClassName,
      "field-sizing-content min-h-24 resize-y py-2.5 leading-relaxed",
      className,
    )}
    {...props}
  />
);
