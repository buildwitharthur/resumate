"use client";

import { Tooltip as TooltipPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root> & {
  /** Atraso para abrir, em ms. */
  delayDuration?: number;
};

/** Já inclui o Provider: não precisa envolver o app. */
export const Tooltip = ({ delayDuration = 300, ...props }: TooltipProps) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration}>
    <TooltipPrimitive.Root {...props} />
  </TooltipPrimitive.Provider>
);

export const TooltipTrigger = TooltipPrimitive.Trigger;

/** Grafite nos dois temas, como a sidebar. Só texto curto, nunca conteúdo interativo. */
export const TooltipContent = ({
  className,
  sideOffset = 6,
  children,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      sideOffset={sideOffset}
      className={cn(
        "z-(--z-tooltip) max-w-64 rounded-md bg-sidebar px-2.5 py-1.5 text-xs text-on-sidebar shadow-md",
        "origin-(--radix-tooltip-content-transform-origin)",
        "data-[state=delayed-open]:animate-popover-in data-[state=instant-open]:animate-popover-in data-[state=closed]:animate-popover-out",
        className,
      )}
      {...props}
    >
      {children}
      <TooltipPrimitive.Arrow width={10} height={5} className="fill-(--background-color-sidebar)" />
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
);
