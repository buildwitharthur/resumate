import { BasicInfoSection } from "./sections/basic-info-section";
import { Logo } from "@/shared/components/ui/logo";

export const ResumeInfo = () => {
  return (
    <section aria-label="Informações do currículo" className="flex h-full flex-col">
      <header className="flex h-header shrink-0 items-center border-b border-default px-4">
        <Logo variant="wordmark" className="h-6" />
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <BasicInfoSection />
      </div>
    </section>
  );
};
