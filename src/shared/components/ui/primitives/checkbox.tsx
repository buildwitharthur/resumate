"use client";

import { Check, Minus } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Aceita checked="indeterminate" (mostra um traço). Use com <Label htmlFor>. */
export const Checkbox = ({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) => (
  <CheckboxPrimitive.Root
    className={cn(
      "peer group flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-strong bg-surface text-on-brand shadow-sk-field",
      "transition-[background-color,border-color,box-shadow]",
      "data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=checked]:shadow-sk-raise",
      "data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand data-[state=indeterminate]:shadow-sk-raise",
      "aria-invalid:border-danger-600",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center">
      <Check
        aria-hidden
        className="size-3.5 group-data-[state=indeterminate]:hidden"
        strokeWidth={3}
      />
      <Minus
        aria-hidden
        className="hidden size-3.5 group-data-[state=indeterminate]:block"
        strokeWidth={3}
      />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
);
