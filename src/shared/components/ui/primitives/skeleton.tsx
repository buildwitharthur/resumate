import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/** Espaço reservado durante o carregamento. Defina o tamanho pelo className. */
export const Skeleton = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    aria-hidden
    className={cn("animate-pulse rounded-md bg-subtle motion-reduce:animate-none", className)}
    {...props}
  />
);
