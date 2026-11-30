import type { LucideIcon } from "lucide-react";
import { SectionTitle } from "@/shared/components/ui/section-title";

export type MultipleSectionConfig = {
  formKey: string;
  title: string;
  icon: LucideIcon;
  titleKey: string;
  descriptionKey: string;
};

type MultipleSectionProps = {
  config: MultipleSectionConfig;
};

export const MultipleSection = ({ config }: MultipleSectionProps) => {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle icon={config.icon} title={config.title} />
    </section>
  );
};
