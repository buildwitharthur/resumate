"use client";

import { Check, LayoutTemplate } from "lucide-react";
import Image from "next/image";
import { Controller, useFormContext } from "react-hook-form";
import { allTemplates, templateLabels } from "@/features/resume/constants/resume-templates";
import { SectionTitle } from "@/shared/components/ui/section-title";
import { cn } from "@/shared/lib/cn";

export const TemplateSection = () => {
  const { control } = useFormContext<ResumeData>();

  return (
    <section className="flex flex-col gap-4">
      <SectionTitle icon={LayoutTemplate} title="Template" />

      <Controller
        control={control}
        name="structure.template"
        render={({ field }) => (
          <div role="group" aria-label="Escolha o template" className="grid grid-cols-2 gap-3">
            {allTemplates.map((template) => {
              const isSelected = field.value === template;
              const label = templateLabels[template];

              return (
                <button
                  key={`template-${template}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => field.onChange(template)}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-md border bg-surface text-left shadow-xs",
                    "transition-[border-color,box-shadow] duration-(--duration-fast)",
                    "hover:border-strong hover:shadow-sm",
                    isSelected
                      ? "border-brand ring-2 ring-brand"
                      : "border-default",
                  )}
                >
                  <div className="relative aspect-[210/297] w-full overflow-hidden border-b border-default bg-subtle">
                    <Image
                      src={`/images/templates/${template}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 220px, 50vw"
                      className="object-cover object-top transition-transform duration-(--duration-normal) ease-standard group-hover:scale-[1.03]"
                    />

                    {isSelected && (
                      <span
                        aria-hidden
                        className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-brand text-on-brand shadow-sm"
                      >
                        <Check className="size-icon-sm" strokeWidth={3} />
                      </span>
                    )}
                  </div>

                  <span
                    className={cn(
                      "px-3 py-2 text-xs font-medium",
                      isSelected ? "text-brand" : "text-secondary",
                    )}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      />
    </section>
  );
};
