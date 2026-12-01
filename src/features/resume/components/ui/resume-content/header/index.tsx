import { CopyButton } from "./copy-button";
import { DeleteButton } from "./delete-button";
import { DownloadButton } from "./download-button";
import { ResumeBreadcrumb } from "./resume-breadcrumb";

export const ResumeContentHeader = () => {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-4 border-b border-default px-4">
      <ResumeBreadcrumb />

      <div role="toolbar" aria-label="Ações do currículo" className="flex items-center gap-0.5">
        <DeleteButton />
        <CopyButton />
        <DownloadButton />
      </div>
    </header>
  );
};
