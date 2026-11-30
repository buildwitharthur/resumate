"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Label } from "@/shared/components/ui/primitives/label";
import { Textarea } from "@/shared/components/ui/primitives/textarea";
import { cn } from "@/shared/lib/cn";

type TextareaFieldProps = ComponentProps<typeof Textarea> & {
  name: string;
  label: string;
  containerClassName?: string;
};

export const TextareaField = ({
  name,
  label,
  containerClassName,
  disabled,
  ...props
}: TextareaFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", containerClassName)}>
          <Label htmlFor={name}>{label}</Label>
          <Textarea
            {...props}
            {...field}
            id={name}
            disabled={disabled || formState.isSubmitting}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.error && (
            <p className="text-xs font-medium text-danger-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
};
