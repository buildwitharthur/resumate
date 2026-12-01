"use client";

import { Sparkles } from "lucide-react";
import {
  type MultipleSectionConfig,
  MultipleSection,
} from "./multiple-section";
import { InputField } from "@/shared/components/ui/fields/input-field";

const SkillFields = ({ index }: { index: number }) => {
  const base = `content.skills.${index}` as const;

  return (
    <div className="flex flex-col gap-4">
      <InputField
        name={`${base}.category`}
        label="Categoria"
        placeholder="Tecnologias, Idiomas, Ferramentas..."
      />
      <InputField
        name={`${base}.items`}
        label="Itens, separados por vírgula"
        placeholder="React, TypeScript, Node.js"
      />
    </div>
  );
};

const skillConfig: MultipleSectionConfig<"skills"> = {
  formKey: "skills",
  title: "Habilidades e conhecimentos",
  description: "Agrupe por categoria: tecnologias, idiomas, ferramentas.",
  icon: Sparkles,
  addLabel: "Adicionar categoria",
  untitledLabel: "Nova categoria",
  createItem: () => ({ id: crypto.randomUUID(), category: "", items: "" }),
  getTitle: (item) => item.category,
  getDescription: (item) => item.items,
  fields: SkillFields,
};

export const SkillSection = () => <MultipleSection config={skillConfig} />;
