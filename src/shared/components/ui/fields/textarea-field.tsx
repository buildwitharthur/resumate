"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Label } from "@/shared/components/ui/primitives/label";
import { Textarea } from "@/shared/components/ui/primitives/textarea";

type TextareaFieldProps = ComponentProps<typeof Textarea> & {
  name: string;
  label: string;
};

export const TextareaField = ({ name, label, disabled, ...props }: TextareaFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-1.5">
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
