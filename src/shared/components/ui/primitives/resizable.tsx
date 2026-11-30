"use client";

import { GripVertical } from "lucide-react";
import type { ComponentProps } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { cn } from "@/shared/lib/cn";

export const ResizablePanelGroup = ({
  className,
  ...props
}: ComponentProps<typeof Group>) => (
  <Group className={cn("size-full", className)} {...props} />
);

export const ResizablePanel = Panel;

/** Divisória arrastável. A linha fica em ::after para a área de clique ser maior que o traço. */
export const ResizableHandle = ({
  className,
  withHandle = false,
  ...props
}: ComponentProps<typeof Separator> & {
  /** Mostra o botão de arraste (grip) no meio da divisória. */
  withHandle?: boolean;
}) => (
  <Separator
    className={cn(
      "relative flex w-px shrink-0 items-center justify-center bg-(--border-color-default)",
      "transition-colors hover:bg-(--border-color-strong) data-[separator=active]:bg-brand",
      "after:absolute after:inset-y-0 after:left-1/2 after:w-3 after:-translate-x-1/2",
      className,
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-6 w-3.5 items-center justify-center rounded-sm border border-default bg-raised shadow-xs">
        <GripVertical aria-hidden className="size-2.5 text-muted" />
      </div>
    )}
  </Separator>
);
