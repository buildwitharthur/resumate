"use client";

import { Maximize, Minus, Plus, type LucideIcon } from "lucide-react";
import { useControls, useTransformComponent, useTransformInit } from "react-zoom-pan-pinch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/primitives/tooltip";
import { cn } from "@/shared/lib/cn";

/** Nunca amplia além de 100% ao ajustar: a folha não deve parecer maior que o papel. */
const FIT_OPTIONS = { maxScale: 1 } as const;

/**
 * Painel físico de zoom: carcaça elevada (sk-pod), teclas que afundam (sk-key)
 * e um visor escavado com a porcentagem atual (sk-readout).
 * Precisa ficar dentro do <TransformWrapper>.
 */
export const ResumeContentControls = () => {
  const { zoomIn, zoomOut, fitToView } = useControls();
  const zoom = useTransformComponent(({ state }) => Math.round(state.scale * 100));

  // Abre com a folha inteira visível, sem animação.
  useTransformInit(() => {
    fitToView({ ...FIT_OPTIONS, animationTime: 0 });
  });

  // Centralizado com inset-x + mx-auto (sem translate): a animação de entrada usa translate.
  return (
    <div
      role="toolbar"
      aria-label="Zoom da folha"
      className="sk-pod animate-pod-in absolute inset-x-0 bottom-6 z-10 mx-auto flex w-fit items-center gap-1 rounded-full p-1.5"
    >
      <PodKey label="Diminuir zoom" icon={Minus} onClick={() => zoomOut()} />

      {/* aria-live off: o valor muda a cada passo do scroll e viraria ruído no leitor de tela. */}
      <output
        aria-live="off"
        aria-label="Zoom atual"
        className="sk-readout flex h-7 min-w-14 items-center justify-center rounded-full px-2 font-mono text-xs font-medium tabular-nums"
      >
        {zoom}%
      </output>

      <PodKey label="Aumentar zoom" icon={Plus} onClick={() => zoomIn()} />

      <span aria-hidden className="sk-groove-x mx-1 h-5 w-px" />

      <PodKey label="Ajustar à tela" icon={Maximize} onClick={() => fitToView(FIT_OPTIONS)} />
    </div>
  );
};

type PodKeyProps = {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
};

const PodKey = ({ label, icon: Icon, onClick }: PodKeyProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={cn(
          "sk-key flex size-8 cursor-pointer items-center justify-center rounded-full",
          "[&_svg]:size-4",
        )}
      >
        <Icon aria-hidden strokeWidth={2.25} />
      </button>
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);
