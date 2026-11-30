import { ListTree } from "lucide-react";
import { SectionTitle } from "@/shared/components/ui/section-title";

export const ResumeStructure = () => {
  return (
    <section aria-label="Estrutura do currículo" className="h-full overflow-y-auto p-4">
      <SectionTitle icon={ListTree} title="Estrutura" />
    </section>
  );
};
