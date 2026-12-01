import { Download } from "lucide-react";
import { Button } from "@/shared/components/ui/primitives/button";

/** Ação principal do editor: único botão sólido da barra. */
export const DownloadButton = () => {
  // TODO: gerar o PDF.
  return (
    <Button size="sm">
      <Download aria-hidden />
      Baixar PDF
    </Button>
  );
};
