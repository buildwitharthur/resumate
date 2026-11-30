"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Label } from "@/shared/components/ui/primitives/label";
import { Switch } from "@/shared/components/ui/primitives/switch";
import { cn } from "@/shared/lib/cn";

type SwitchFieldProps = ComponentProps<typeof Switch> & {
  name: string;
  label: string;
  containerClassName?: string;
};

export const SwitchField = ({
  name,
  label,
  containerClassName,
  disabled,
  ...props
}: SwitchFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", containerClassName)}>
          <div className="flex items-center gap-2.5">
            <Switch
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
            <p className="text-xs font-medium text-danger-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
};
