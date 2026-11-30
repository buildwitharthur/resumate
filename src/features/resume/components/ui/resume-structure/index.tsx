import { TemplateSection } from "./template-section";
import { Separator } from "@/shared/components/ui/primitives/separator";

export const ResumeStructure = () => {
  return (
    <section
      aria-label="Estrutura do currículo"
      className="flex h-full flex-col gap-6 overflow-y-auto p-4"
    >
      <TemplateSection />
      <Separator />
    </section>
  );
};
