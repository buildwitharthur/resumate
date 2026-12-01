import { CopyButton } from "./copy-button";
import { DeleteButton } from "./delete-button";
import { DownloadButton } from "./download-button";
import { ResumeBreadcrumb } from "./resume-breadcrumb";
import { Separator } from "@/shared/components/ui/primitives/separator";

export const ResumeContentHeader = () => {
  return (
    <header className="flex h-toolbar shrink-0 items-center justify-between gap-4 border-b border-default bg-surface px-4">
      <ResumeBreadcrumb />

      <div role="toolbar" aria-label="Ações do currículo" className="flex items-center gap-1">
        <DeleteButton />
        <CopyButton />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-5" />
        <DownloadButton />
      </div>
    </header>
  );
};
