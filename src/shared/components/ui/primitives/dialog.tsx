"use client";

import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/* Compartilhadas com o AlertDialog. */
export const dialogOverlayClassName = cn(
  "fixed inset-0 z-(--z-overlay) bg-overlay",
  "data-[state=open]:animate-overlay-in data-[state=closed]:animate-overlay-out",
);
export const dialogContentClassName = cn(
  "fixed top-1/2 left-1/2 z-(--z-modal) flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto",
  "rounded-xl border border-default bg-raised p-6 text-primary shadow-xl",
  "data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out",
);
export const dialogTitleClassName =
  "font-display text-lg font-semibold tracking-tight text-primary";
export const dialogDescriptionClassName = "text-sm text-secondary";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export const DialogOverlay = ({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) => (
  <DialogPrimitive.Overlay className={cn(dialogOverlayClassName, className)} {...props} />
);

type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  /** Mostra o botão de fechar (X) no canto. Padrão: true. */
  showCloseButton?: boolean;
};

/**
 * Já inclui portal e overlay. Sempre use um DialogTitle dentro
 * (pode ser visualmente oculto com className="sr-only").
 */
export const DialogContent = ({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content className={cn(dialogContentClassName, className)} {...props}>
      {children}

      {showCloseButton && (
        <DialogPrimitive.Close className="absolute top-4 right-4 flex size-control-sm items-center justify-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-primary">
          <X aria-hidden className="size-icon-md" strokeWidth={1.75} />
          <span className="sr-only">Fechar</span>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPortal>
);

/** Título + descrição. O pr-8 deixa espaço para o botão de fechar. */
export const DialogHeader = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={cn("flex flex-col gap-1.5 pr-8", className)} {...props} />
);

/** Ações. No mobile empilham (ação principal em cima); a partir de sm ficam à direita. */
export const DialogFooter = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
    {...props}
  />
);

export const DialogTitle = ({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) => (
  <DialogPrimitive.Title className={cn(dialogTitleClassName, className)} {...props} />
);

export const DialogDescription = ({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) => (
  <DialogPrimitive.Description
    className={cn(dialogDescriptionClassName, className)}
    {...props}
  />
);
