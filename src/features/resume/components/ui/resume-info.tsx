import { BasicInfoSection } from "./sections/basic-info-section";
import { SummarySection } from "./sections/summary-section";
import { Logo } from "@/shared/components/ui/logo";
import { Separator } from "@/shared/components/ui/primitives/separator";

export const ResumeInfo = () => {
  return (
    <section aria-label="Informações do currículo" className="flex h-full flex-col">
      <header className="flex h-header shrink-0 items-center border-b border-default px-4">
        <Logo variant="wordmark" className="h-6" />
      </header>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
        <BasicInfoSection />
        <Separator />
        <SummarySection />
      </div>
    </section>
  );
};
