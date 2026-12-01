import { type CSSProperties, Fragment } from "react";
import { BasicInfoSection } from "./basic-info-section";
import { CourseSection } from "./course-section";
import { EducationSection } from "./education-section";
import { ExperienceSection } from "./experience-section";
import { SkillSection } from "./skill-section";
import { SummarySection } from "./summary-section";
import { Logo } from "@/shared/components/ui/logo";
import { Separator } from "@/shared/components/ui/primitives/separator";

/** Mesma ordem em que as seções aparecem na folha. */
const sections = [
  { key: "basic-info", Section: BasicInfoSection },
  { key: "summary", Section: SummarySection },
  { key: "experiences", Section: ExperienceSection },
  { key: "educations", Section: EducationSection },
  { key: "courses", Section: CourseSection },
  { key: "skills", Section: SkillSection },
];

/** Atraso da cascata de entrada de cada bloco do formulário. */
const stagger = (index: number) => ({ "--stagger": `${index * 50}ms` }) as CSSProperties;

export const ResumeInfo = () => {
  return (
    <section aria-label="Informações do currículo" className="flex h-full flex-col bg-surface">
      <header className="flex h-toolbar shrink-0 items-center border-b border-default px-6">
        <Logo variant="wordmark" className="h-5" priority />
      </header>

      {/*
        @container: o grid dos campos segue a largura do painel, não da tela.
        scroll-py-6: folga quando um card aberto é trazido para a área visível.
      */}
      <div className="scroll-area @container flex-1 scroll-py-6">
        <div aria-hidden className="scroll-edge-top" />
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 pt-6 pb-16">
          {sections.map(({ key, Section }, index) => (
            <Fragment key={key}>
              {index > 0 && <Separator className="animate-rise-in" style={stagger(index * 2 - 1)} />}
              <div className="animate-rise-in" style={stagger(index * 2)}>
                <Section />
              </div>
            </Fragment>
          ))}
        </div>
        <div aria-hidden className="scroll-edge-bottom" />
      </div>
    </section>
  );
};
