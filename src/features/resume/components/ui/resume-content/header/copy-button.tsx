import { Copy } from "lucide-react";
import { Button } from "@/shared/components/ui/primitives/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/primitives/tooltip";

export const CopyButton = () => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Copiar currículo">
          <Copy aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Copiar currículo</TooltipContent>
    </Tooltip>
  );
};
