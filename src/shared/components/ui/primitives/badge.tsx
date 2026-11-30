import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

const variants = {
  neutral: "bg-subtle text-secondary",
  brand: "bg-brand-subtle text-brand",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
  info: "bg-info-50 text-info-700",
} as const;

export type BadgeVariant = keyof typeof variants;

type BadgeProps = ComponentProps<"span"> & {
  variant?: BadgeVariant;
};

/** Rótulo curto de status ou categoria. Aceita um ícone antes do texto. */
export const Badge = ({ className, variant = "neutral", ...props }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
      "[&_svg]:size-3.5 [&_svg]:shrink-0",
      variants[variant],
      className,
    )}
    {...props}
  />
);
