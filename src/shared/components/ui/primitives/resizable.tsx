"use client";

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
  /** Mostra a alça de arraste (pílula com ranhuras) no meio da divisória. */
  withHandle?: boolean;
}) => (
  <Separator
    className={cn(
      "group/handle relative flex w-px shrink-0 items-center justify-center bg-(--border-color-default)",
      "transition-colors hover:bg-(--border-color-strong) data-[separator=active]:bg-brand",
      "after:absolute after:inset-y-0 after:left-1/2 after:w-3 after:-translate-x-1/2",
      className,
    )}
    {...props}
  >
    {withHandle && (
      <div
        className={cn(
          "sk-tile z-10 flex h-9 w-2.5 flex-col items-center justify-center gap-0.75 rounded-full",
          "transition-[scale] duration-(--duration-fast) group-hover/handle:scale-y-110",
          "group-data-[separator=active]/handle:scale-y-110",
        )}
      >
        {[0, 1, 2].map((groove) => (
          <span
            key={groove}
            aria-hidden
            className="sk-groove-y h-px w-1 rounded-full"
          />
        ))}
      </div>
    )}
  </Separator>
);
