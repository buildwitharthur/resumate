import { Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/primitives/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/ui/primitives/tooltip";

export const DeleteButton = () => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Excluir currículo"
          className="hover:bg-danger-600/10 hover:text-danger-600"
        >
          <Trash2 aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Excluir currículo</TooltipContent>
    </Tooltip>
  );
};
