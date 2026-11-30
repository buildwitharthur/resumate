"use client";

import type { ComponentProps } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Label } from "@/shared/components/ui/primitives/label";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/primitives/select";
import { cn } from "@/shared/lib/cn";

type SelectFieldProps = ComponentProps<typeof Select> & {
  name: string;
  label: string;
  containerClassName?: string;
  placeholder?: string;
};

/** Os <SelectItem> entram como children. */
export const SelectField = ({
  name,
  label,
  containerClassName,
  placeholder,
  disabled,
  children,
  ...props
}: SelectFieldProps) => {
  const { control, formState } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", containerClassName)}>
          <Label htmlFor={name}>{label}</Label>
          <Select
            {...props}
            name={name}
            value={field.value}
            onValueChange={field.onChange}
            disabled={disabled || formState.isSubmitting}
          >
            <SelectTrigger
              ref={field.ref}
              id={name}
              onBlur={field.onBlur}
              aria-invalid={fieldState.invalid}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>{children}</SelectContent>
          </Select>
          {fieldState.error && (
            <p className="text-xs font-medium text-danger-600">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
};
