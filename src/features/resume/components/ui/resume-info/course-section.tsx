"use client";

import { Award } from "lucide-react";
import { type MultipleSectionConfig, MultipleSection } from "./multiple-section";
import { formatYear } from "@/features/resume/utils/format-resume-fields";
import { InputField } from "@/shared/components/ui/fields/input-field";

const CourseFields = ({ index }: { index: number }) => {
  const base = `content.courses.${index}` as const;

  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-4 @md:grid-cols-[1fr_7rem]">
      <InputField
        containerClassName="@md:col-span-2"
        name={`${base}.name`}
        label="Nome"
        placeholder="AWS Cloud Practitioner"
      />
      <InputField
        name={`${base}.institution`}
        label="Instituição"
        placeholder="Amazon Web Services"
      />
      <InputField
        name={`${base}.year`}
        label="Ano"
        placeholder="AAAA"
        inputMode="numeric"
        format={formatYear}
      />
    </div>
  );
};

const courseConfig: MultipleSectionConfig<"courses"> = {
  formKey: "courses",
  title: "Cursos e certificações",
  description: "Os que têm relação com a vaga.",
  icon: Award,
  addLabel: "Adicionar curso",
  untitledLabel: "Novo curso",
  createItem: () => ({ id: crypto.randomUUID(), name: "", institution: "", year: "" }),
  getTitle: (item) => item.name,
  getDescription: (item) => [item.institution, item.year].filter(Boolean).join(" · "),
  fields: CourseFields,
};

export const CourseSection = () => <MultipleSection config={courseConfig} />;
