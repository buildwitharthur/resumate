import type { CSSProperties } from "react";
import { BasicInfoSection } from "./basic-info-section";
import { SummarySection } from "./summary-section";
import { Logo } from "@/shared/components/ui/logo";
import { Separator } from "@/shared/components/ui/primitives/separator";

/** Atraso da cascata de entrada de cada bloco do formulário. */
const stagger = (index: number) => ({ "--stagger": `${index * 60}ms` }) as CSSProperties;

export const ResumeInfo = () => {
  return (
    <section aria-label="Informações do currículo" className="flex h-full flex-col bg-surface">
      <header className="flex h-toolbar shrink-0 items-center border-b border-default px-6">
        <Logo variant="wordmark" className="h-5" priority />
      </header>

      {/* @container: o grid dos campos segue a largura do painel, não da tela. */}
      <div className="@container flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 pt-6 pb-16">
          <div className="animate-rise-in" style={stagger(0)}>
            <BasicInfoSection />
          </div>
          <Separator className="animate-rise-in" style={stagger(1)} />
          <div className="animate-rise-in" style={stagger(2)}>
            <SummarySection />
          </div>
        </div>
      </div>
    </section>
  );
};
