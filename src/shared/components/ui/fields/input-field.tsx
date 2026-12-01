"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/shared/components/ui/primitives/input";
import { Label } from "@/shared/components/ui/primitives/label";
import { cn } from "@/shared/lib/cn";

type InputFieldProps = ComponentProps<typeof Input> & {
  name: string;
  label: string;
  containerClassName?: string;
  /** Transforma o texto digitado antes de salvar no formulário (ex.: máscara "MM/AAAA"). */
  format?: (value: string) => string;
};

export const InputField = ({
  name,
  label,
  containerClassName,
  disabled,
  format,
  ...props
}: InputFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", containerClassName)}>
          <Label htmlFor={name}>{label}</Label>
          <Input
            {...props}
            {...field}
            onChange={(event) =>
              field.onChange(format ? format(event.target.value) : event.target.value)
            }
            id={name}
            disabled={disabled || formState.isSubmitting}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.error && (
            <p className="text-xs font-medium text-danger-600">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};
