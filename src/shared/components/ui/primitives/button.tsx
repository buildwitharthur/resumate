import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { Spinner } from "./spinner";

const variants = {
  /** Ação principal da tela. Uma por área. */
  primary:
    "bg-brand text-on-brand shadow-sk-raise hover:bg-brand-hover active:shadow-sk-press",
  /** Ações secundárias, ao lado da principal. */
  secondary:
    "border border-strong bg-surface text-primary shadow-xs hover:bg-subtle active:shadow-sk-press",
  /** Ações discretas: barras de ferramentas, botões só com ícone. */
  ghost: "text-secondary hover:bg-subtle hover:text-primary",
  /** Ações destrutivas (excluir). */
  danger:
    "bg-danger-600 text-(--palette-neutral-0) shadow-sk-raise hover:bg-danger-700 active:shadow-sk-press",
} as const;

const sizes = {
  sm: "h-control-sm gap-1.5 px-3 text-sm",
  md: "h-control-md gap-2 px-4 text-sm",
  lg: "h-control-lg gap-2 px-5 text-md",
  /** Só ícone: sempre passe aria-label. */
  "icon-sm": "size-control-sm",
  "icon-md": "size-control-md",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type ButtonVariantsOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/** Classes do botão, para elementos que não são <Button> (ex.: AlertDialogAction). */
export const buttonVariants = ({ variant = "primary", size = "md" }: ButtonVariantsOptions = {}) =>
  cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md font-medium whitespace-nowrap select-none",
    "transition-[background-color,box-shadow,color]",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:size-icon-sm [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
  );

type ButtonProps = ComponentProps<"button"> &
  ButtonVariantsOptions & {
    /** Renderiza o filho no lugar do <button> (ex.: <Link>) com as classes do botão. */
    asChild?: boolean;
    /** Desabilita e mostra um spinner antes do texto. Ignorado com asChild. */
    loading?: boolean;
  };

export const Button = ({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) => {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
};
