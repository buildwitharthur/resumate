"use client";

import { Download, RotateCcw, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import { useControls } from "react-zoom-pan-pinch";
import { Button } from "@/shared/components/ui/primitives/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/primitives/tooltip";

type ControlAction = {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
};

/** Precisa ficar dentro do <TransformWrapper>. */
export const ResumeContentControls = () => {
  const { zoomIn, zoomOut, centerView } = useControls();

  const actions: ControlAction[] = [
    { label: "Aumentar zoom", icon: ZoomIn, onClick: () => zoomIn() },
    { label: "Diminuir zoom", icon: ZoomOut, onClick: () => zoomOut() },
    // centerView com a escala inicial: volta o zoom e recentraliza a folha.
    { label: "Redefinir zoom", icon: RotateCcw, onClick: () => centerView(0.5) },
    // TODO: baixar PDF.
    { label: "Baixar PDF", icon: Download, onClick: () => {} },
  ];

  return (
    <div
      role="toolbar"
      aria-label="Controles da folha"
      className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full border border-default bg-surface/80 p-1 shadow-md backdrop-blur-sm"
    >
      {actions.map(({ label, icon: Icon, onClick }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={label}
              onClick={onClick}
              className="size-7 rounded-full [&_svg]:size-3.5"
            >
              <Icon aria-hidden />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
};
