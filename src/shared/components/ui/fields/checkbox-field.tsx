"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Checkbox } from "@/shared/components/ui/primitives/checkbox";
import { Label } from "@/shared/components/ui/primitives/label";

type CheckboxFieldProps = ComponentProps<typeof Checkbox> & {
  name: string;
  label: string;
};

export const CheckboxField = ({
  name,
  label,
  disabled,
  ...props
}: CheckboxFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <Checkbox
              {...props}
              ref={field.ref}
              id={name}
              name={name}
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
              disabled={disabled || formState.isSubmitting}
              aria-invalid={fieldState.invalid}
            />
            <Label htmlFor={name}>{label}</Label>
          </div>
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
