"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Liga/desliga com efeito imediato (sem botão de salvar). Use com <Label htmlFor>. */
export const Switch = ({ className, ...props }: ComponentProps<typeof SwitchPrimitive.Root>) => (
  <SwitchPrimitive.Root
    className={cn(
      "peer inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-control p-0.5 shadow-sk-field",
      "transition-colors data-[state=checked]:bg-brand",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn(
        "block size-5 rounded-full bg-(--palette-neutral-0) shadow-sk-knob",
        "transition-[translate] duration-(--duration-normal) data-[state=checked]:translate-x-4",
      )}
    />
  </SwitchPrimitive.Root>
);
