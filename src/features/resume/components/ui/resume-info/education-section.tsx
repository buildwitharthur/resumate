"use client";

import { GraduationCap } from "lucide-react";
import { useWatch } from "react-hook-form";
import { type MultipleSectionConfig, MultipleSection } from "./multiple-section";
import { educationDegrees } from "@/features/resume/constants/education-degrees";
import { formatYear } from "@/features/resume/utils/format-resume-fields";
import { CheckboxField } from "@/shared/components/ui/fields/checkbox-field";
import { InputField } from "@/shared/components/ui/fields/input-field";
import { SelectField } from "@/shared/components/ui/fields/select-field";
import { SelectItem } from "@/shared/components/ui/primitives/select";

const EducationFields = ({ index }: { index: number }) => {
  const base = `content.educations.${index}` as const;
  const inProgress = useWatch<ResumeData, `${typeof base}.inProgress`>({
    name: `${base}.inProgress`,
  });

  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-4 @md:grid-cols-2">
      <InputField
        containerClassName="@md:col-span-2"
        name={`${base}.course`}
        label="Curso"
        placeholder="Sistemas de Informação"
      />
      <InputField
        containerClassName="@md:col-span-2"
        name={`${base}.institution`}
        label="Instituição"
        placeholder="Universidade Federal de Minas Gerais"
      />
      <SelectField name={`${base}.degree`} label="Nível" placeholder="Selecione">
        {educationDegrees.map((degree) => (
          <SelectItem key={degree} value={degree}>
            {degree}
          </SelectItem>
        ))}
      </SelectField>
      <InputField
        name={`${base}.endYear`}
        label={inProgress ? "Previsão de conclusão" : "Ano de conclusão"}
        placeholder="AAAA"
        inputMode="numeric"
        format={formatYear}
      />
      <CheckboxField
        containerClassName="@md:col-span-2"
        name={`${base}.inProgress`}
        label="Em andamento"
      />
    </div>
  );
};

const educationConfig: MultipleSectionConfig<"educations"> = {
  formKey: "educations",
  title: "Formação acadêmica",
  description: "Graduação, pós, cursos técnicos.",
  icon: GraduationCap,
  addLabel: "Adicionar formação",
  untitledLabel: "Nova formação",
  createItem: () => ({
    id: crypto.randomUUID(),
    institution: "",
    degree: "",
    course: "",
    endYear: "",
    inProgress: false,
  }),
  getTitle: (item) => item.course || item.institution,
  getDescription: (item) =>
    [item.course ? item.institution : "", item.degree].filter(Boolean).join(" · "),
  fields: EducationFields,
};

export const EducationSection = () => <MultipleSection config={educationConfig} />;
