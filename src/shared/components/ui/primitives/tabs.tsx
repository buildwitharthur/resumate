"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

export const Tabs = TabsPrimitive.Root;

/** Trilho levemente escavado; a aba ativa fica em relevo dentro dele. */
export const TabsList = ({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) => (
  <TabsPrimitive.List
    className={cn(
      "inline-flex h-control-md items-center gap-1 rounded-lg bg-well p-1 shadow-sk-field",
      className,
    )}
    {...props}
  />
);

export const TabsTrigger = ({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger>) => (
  <TabsPrimitive.Trigger
    className={cn(
      "inline-flex h-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap text-secondary",
      "transition-[background-color,color,box-shadow] hover:text-primary",
      "data-[state=active]:bg-raised data-[state=active]:text-primary data-[state=active]:shadow-sm",
      "disabled:pointer-events-none disabled:opacity-50",
      "[&_svg]:size-icon-sm [&_svg]:shrink-0",
      className,
    )}
    {...props}
  />
);

export const TabsContent = ({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Content>) => (
  <TabsPrimitive.Content className={cn("rounded-md", className)} {...props} />
);
