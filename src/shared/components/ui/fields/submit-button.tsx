"use client";

import type { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { Button } from "@/shared/components/ui/primitives/button";

type SubmitButtonProps = ComponentProps<typeof Button>;

/** Botão de submit que desabilita (com spinner) enquanto o formulário está enviando. */
export const SubmitButton = ({
  loading,
  disabled,
  ...props
}: SubmitButtonProps) => {
  const { formState } = useFormContext();

  return (
    <Button
      type="submit"
      {...props}
      loading={loading || formState.isSubmitting}
      disabled={disabled || formState.isSubmitting}
    />
  );
};
