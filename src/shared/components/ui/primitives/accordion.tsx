"use client";

import { ChevronRight } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

/** Lista de blocos recolhíveis. Use type="single" collapsible para um aberto por vez. */
export const Accordion = AccordionPrimitive.Root;

/** Cada item é um card; aberto, ganha borda e sombra um pouco mais fortes. */
export const AccordionItem = ({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Item>) => (
  <AccordionPrimitive.Item
    className={cn(
      "rounded-lg border border-default bg-surface shadow-xs",
      "transition-[border-color,box-shadow] duration-(--duration-normal)",
      "hover:border-strong data-[state=open]:border-strong data-[state=open]:shadow-sm",
      className,
    )}
    {...props}
  />
);

type AccordionTriggerProps = ComponentProps<typeof AccordionPrimitive.Trigger> & {
  /** Botões ao lado do gatilho. Ficam fora dele: botão dentro de botão é inválido. */
  actions?: ReactNode;
};

export const AccordionTrigger = ({
  className,
  children,
  actions,
  ...props
}: AccordionTriggerProps) => (
  <AccordionPrimitive.Header className="flex items-center gap-1 pr-2">
    <AccordionPrimitive.Trigger
      className={cn(
        "group/trigger flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg py-3 pl-3 text-left",
        className,
      )}
      {...props}
    >
      <ChevronRight
        aria-hidden
        className={cn(
          "size-icon-sm shrink-0 text-muted transition-transform duration-(--duration-normal) ease-standard",
          "group-data-[state=open]/trigger:rotate-90",
        )}
      />
      <span className="min-w-0 flex-1">{children}</span>
    </AccordionPrimitive.Trigger>
    {actions}
  </AccordionPrimitive.Header>
);

/** O respiro interno fica dentro do overflow-hidden para não cortar o halo de foco dos campos. */
export const AccordionContent = ({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Content>) => (
  <AccordionPrimitive.Content
    className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("border-t border-default px-4 pt-4 pb-5", className)}>{children}</div>
  </AccordionPrimitive.Content>
);
