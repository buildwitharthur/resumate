"use client";

import { BriefcaseBusiness } from "lucide-react";
import { useWatch } from "react-hook-form";
import { type MultipleSectionConfig, MultipleSection } from "./multiple-section";
import { formatMonthYear, formatPeriod } from "@/features/resume/utils/format-resume-fields";
import { CheckboxField } from "@/shared/components/ui/fields/checkbox-field";
import { InputField } from "@/shared/components/ui/fields/input-field";
import { TextareaField } from "@/shared/components/ui/fields/textarea-field";
import { TextareaListField } from "@/shared/components/ui/fields/textarea-list-field";

const ExperienceFields = ({ index }: { index: number }) => {
  const base = `content.experiences.${index}` as const;
  const current = useWatch<ResumeData, `${typeof base}.current`>({ name: `${base}.current` });

  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-4 @md:grid-cols-2">
      <InputField
        containerClassName="@md:col-span-2"
        name={`${base}.position`}
        label="Cargo"
        placeholder="Desenvolvedora Front-end"
      />
      <InputField
        containerClassName="@md:col-span-2"
        name={`${base}.company`}
        label="Empresa"
        placeholder="Nome da empresa"
      />
      <InputField
        name={`${base}.startDate`}
        label="Início"
        placeholder="MM/AAAA"
        inputMode="numeric"
        format={formatMonthYear}
      />
      <InputField
        name={`${base}.endDate`}
        label="Fim"
        placeholder={current ? "Atual" : "MM/AAAA"}
        inputMode="numeric"
        format={formatMonthYear}
        disabled={current}
      />
      <CheckboxField
        containerClassName="@md:col-span-2"
        name={`${base}.current`}
        label="Trabalho aqui atualmente"
      />
      <TextareaField
        containerClassName="@md:col-span-2"
        className="min-h-16"
        name={`${base}.description`}
        label="Descrição"
        placeholder="Em uma frase: o que você fazia e em que contexto."
        rows={2}
      />
      <TextareaListField
        containerClassName="@md:col-span-2"
        name={`${base}.highlights`}
        label="Conquistas"
        hint="Uma por linha. Comece com um verbo e traga números quando puder."
        placeholder={"Reduzi o tempo de carregamento em 40%\nCriei o design system usado por 6 times"}
      />
    </div>
  );
};

const experienceConfig: MultipleSectionConfig<"experiences"> = {
  formKey: "experiences",
  title: "Experiência profissional",
  description: "Da mais recente para a mais antiga.",
  icon: BriefcaseBusiness,
  addLabel: "Adicionar experiência",
  untitledLabel: "Nova experiência",
  createItem: () => ({
    id: crypto.randomUUID(),
    position: "",
    company: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
    highlights: [],
  }),
  getTitle: (item) => item.position,
  getDescription: (item) => [item.company, formatPeriod(item)].filter(Boolean).join(" · "),
  fields: ExperienceFields,
};

export const ExperienceSection = () => <MultipleSection config={experienceConfig} />;
