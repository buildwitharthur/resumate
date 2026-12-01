import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/**
 * Aparência compartilhada dos campos de texto (Input, Textarea, SelectTrigger).
 *   - repouso: levemente afundado (bg-field + shadow-field);
 *   - hover: borda um tom mais forte;
 *   - foco / select aberto: clareia, borda verde-mate e halo;
 *   - inválido: borda e halo em vermelho.
 */
export const inputClassName = cn(
  "w-full rounded-md border border-field bg-field px-3 text-sm text-primary shadow-field",
  "caret-(--color-brand) placeholder:text-muted",
  "transition-[background-color,border-color,box-shadow] duration-(--duration-normal)",
  "hover:border-field-hover",
  "focus-visible:border-brand focus-visible:bg-field-focus focus-visible:shadow-field-focus focus-visible:outline-none",
  "data-[state=open]:border-brand data-[state=open]:bg-field-focus data-[state=open]:shadow-field-focus",
  "aria-invalid:border-danger-600 aria-invalid:focus-visible:shadow-field-invalid",
  // Autopreenchimento do navegador: mantém o fundo e a cor do texto do tema.
  "autofill:shadow-[inset_0_0_0_100px_var(--background-color-field-focus)] autofill:[-webkit-text-fill-color:var(--text-color-primary)]",
  "disabled:cursor-not-allowed disabled:border-default disabled:bg-subtle disabled:text-muted disabled:shadow-none",
);

export const Input = ({ className, ...props }: ComponentProps<"input">) => (
  <input className={cn(inputClassName, "h-control-md", className)} {...props} />
);
