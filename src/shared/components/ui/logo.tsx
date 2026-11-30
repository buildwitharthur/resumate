import Image from "next/image";
import { cn } from "@/shared/lib/cn";

const variants = {
  /** Símbolo + nome, lado a lado. Uso padrão (header, rodapé). */
  horizontal: { file: "resumate-logo", width: 203, height: 48 },
  /** Símbolo acima do nome. Telas de login, estados vazios. */
  stacked: { file: "resumate-logo-stacked", width: 135, height: 101 },
  /** Só o símbolo. Espaços pequenos, avatar, menu recolhido. */
  mark: { file: "resumate-mark", width: 48, height: 48 },
  /** Só o nome. */
  wordmark: { file: "resumate-wordmark", width: 190, height: 32 },
} as const;

type LogoVariant = keyof typeof variants;

/**
 * - auto: troca sozinho entre a versão clara e a escura conforme o tema.
 * - light: versão para fundos claros.
 * - dark: versão para fundos escuros.
 * - mono: versão monocromática.
 */
type LogoTone = "auto" | "light" | "dark" | "mono";

type LogoProps = {
  variant?: LogoVariant;
  tone?: LogoTone;
  /** Controle o tamanho pela altura, ex.: "h-8 w-auto". */
  className?: string;
  priority?: boolean;
  alt?: string;
};

export function Logo({
  variant = "horizontal",
  tone = "auto",
  className,
  priority,
  alt = "Resumate",
}: LogoProps) {
  const { file, width, height } = variants[variant];
  const src = (suffix = "") => `/brand/${file}${suffix}.svg`;
  const imageProps = { width, height, priority };

  if (tone === "auto") {
    return (
      <>
        <Image
          {...imageProps}
          alt={alt}
          src={src()}
          className={cn("w-auto dark:hidden", className)}
        />
        <Image
          {...imageProps}
          alt={alt}
          src={src("-dark")}
          className={cn("hidden w-auto dark:block", className)}
        />
      </>
    );
  }

  const suffix = { light: "", dark: "-dark", mono: "-mono" }[tone];

  return (
    <Image
      {...imageProps}
      alt={alt}
      src={src(suffix)}
      className={cn("w-auto", className)}
    />
  );
}
