import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Aparência compartilhada dos campos de texto (Input, Textarea, SelectTrigger). */
export const inputClassName = cn(
  "w-full rounded-md border border-strong bg-surface px-3 text-sm text-primary shadow-sk-field",
  "transition-[border-color,box-shadow] placeholder:text-muted",
  "focus-visible:border-brand",
  "aria-invalid:border-danger-600 aria-invalid:focus-visible:outline-danger-600",
  "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-muted",
);

export const Input = ({ className, ...props }: ComponentProps<"input">) => (
  <input className={cn(inputClassName, "h-control-md", className)} {...props} />
);
