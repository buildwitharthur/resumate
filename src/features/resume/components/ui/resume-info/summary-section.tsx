import { FileText } from "lucide-react";
import { TextareaField } from "@/shared/components/ui/fields/textarea-field";
import { SectionTitle } from "@/shared/components/ui/section-title";

export const SummarySection = () => {
  return (
    <section className="flex flex-col gap-5">
      <SectionTitle
        icon={FileText}
        title="Sobre você"
        description="Três a cinco linhas sobre sua experiência e o que você busca."
      />

      <TextareaField
        name="content.summary"
        label="Resumo"
        placeholder="Fale um pouco sobre você, sua experiência e seus objetivos"
        rows={6}
      />
    </section>
  );
};
