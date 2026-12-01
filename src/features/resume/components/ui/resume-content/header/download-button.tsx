import { Download } from "lucide-react";
import { Button } from "@/shared/components/ui/primitives/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/primitives/tooltip";

export const DownloadButton = () => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Baixar PDF">
          <Download aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Baixar PDF</TooltipContent>
    </Tooltip>
  );
};
