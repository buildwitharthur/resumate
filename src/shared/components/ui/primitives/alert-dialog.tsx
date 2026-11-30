"use client";

import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { type ButtonVariant, buttonVariants } from "./button";
import {
  DialogFooter,
  DialogHeader,
  dialogContentClassName,
  dialogDescriptionClassName,
  dialogOverlayClassName,
  dialogTitleClassName,
} from "./dialog";

/*
 * Confirmação que exige resposta (ex.: excluir currículo).
 * Diferente do Dialog: não fecha clicando fora nem tem X — só Cancelar ou a ação.
 */

export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
export const AlertDialogHeader = DialogHeader;
export const AlertDialogFooter = DialogFooter;

export const AlertDialogContent = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Content>) => (
  <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className={dialogOverlayClassName} />
    <AlertDialogPrimitive.Content
      className={cn(dialogContentClassName, "max-w-md", className)}
      {...props}
    />
  </AlertDialogPrimitive.Portal>
);

export const AlertDialogTitle = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Title>) => (
  <AlertDialogPrimitive.Title className={cn(dialogTitleClassName, className)} {...props} />
);

export const AlertDialogDescription = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Description>) => (
  <AlertDialogPrimitive.Description
    className={cn(dialogDescriptionClassName, className)}
    {...props}
  />
);

type AlertDialogActionProps = ComponentProps<typeof AlertDialogPrimitive.Action> & {
  /** Use "danger" para ações destrutivas. */
  variant?: ButtonVariant;
};

/** Nomeie pela ação ("Excluir currículo"), nunca "OK" ou "Sim". */
export const AlertDialogAction = ({
  className,
  variant = "primary",
  ...props
}: AlertDialogActionProps) => (
  <AlertDialogPrimitive.Action
    className={cn(buttonVariants({ variant }), className)}
    {...props}
  />
);

export const AlertDialogCancel = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Cancel>) => (
  <AlertDialogPrimitive.Cancel
    className={cn(buttonVariants({ variant: "secondary" }), className)}
    {...props}
  />
);
