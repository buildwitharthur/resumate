"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Label } from "@/shared/components/ui/primitives/label";
import { Textarea } from "@/shared/components/ui/primitives/textarea";
import { cn } from "@/shared/lib/cn";

type TextareaListFieldProps = Omit<
  ComponentProps<typeof Textarea>,
  "value" | "defaultValue" | "onChange"
> & {
  /** Caminho de um campo string[] no formulário. */
  name: string;
  label: string;
  /** Dica curta abaixo do campo. */
  hint?: string;
  containerClassName?: string;
};

/**
 * Edita uma lista de textos (string[]) como um textarea: uma linha por item.
 * Linhas vazias são mantidas enquanto se digita; quem exibe a lista filtra.
 */
export const TextareaListField = ({
  name,
  label,
  hint,
  containerClassName,
  disabled,
  ...props
}: TextareaListFieldProps) => {
  const { control, formState } = useFormContext();
  const hintId = `${name}-hint`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", containerClassName)}>
          <Label htmlFor={name}>{label}</Label>
          <Textarea
            {...props}
            ref={field.ref}
            id={name}
            name={field.name}
            value={((field.value as string[] | undefined) ?? []).join("\n")}
            onChange={(event) => field.onChange(event.target.value.split("\n"))}
            onBlur={field.onBlur}
            disabled={disabled || formState.isSubmitting}
            aria-invalid={fieldState.invalid}
            aria-describedby={hint ? hintId : undefined}
          />
          {hint && (
            <p id={hintId} className="text-xs text-muted">
              {hint}
            </p>
          )}
          {fieldState.error && (
            <p className="text-xs font-medium text-danger-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
};
