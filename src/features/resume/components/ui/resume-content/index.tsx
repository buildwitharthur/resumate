"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { ResumeContentHeader } from "./header";
import { ResumeContentControls } from "./resume-content-controls";
import { ResumeTemplate } from "./templates";
import { hasText } from "@/features/resume/utils/format-resume-fields";

/** true enquanto nada que apareça na folha foi preenchido. */
const isEmptyResume = ({ infos, summary, ...lists }: ResumeContentData) =>
  !hasText(...Object.values(infos), summary) &&
  Object.values(lists).every((list) => list.length === 0);

export const ResumeContent = () => {
  const { control } = useFormContext<ResumeData>();
  // A folha acompanha o formulário a cada alteração.
  const content = useWatch({ control, name: "content" });

  return (
    <section aria-label="Conteúdo do currículo" className="flex h-full flex-col overflow-hidden">
      <h2 className="sr-only">Conteúdo</h2>
      <ResumeContentHeader />

      <div className="sk-desk relative min-h-0 flex-1">
        <TransformWrapper
          centerOnInit
          centerZoomedOut
          minScale={0.3}
          maxScale={3}
          initialScale={0.5}
          limitToBounds={false}
          // Como em editores de design: a roda rola a folha; Ctrl/⌘ + roda (ou pinça) dá zoom.
          // Função: com lista, a lib exige todas as teclas ao mesmo tempo.
          wheel={{ activationKeys: (keys) => keys.includes("Control") || keys.includes("Meta") }}
          trackPadPanning={{ disabled: false, velocityDisabled: true }}
        >
          <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
            {/* Respiro em volta da folha: o "ajustar à tela" mede este bloco. */}
            <div className="p-16 pb-36">
              <div className="relative animate-sheet-in shadow-paper">
                <ResumeTemplate data={content} />

                {/* Fica fora do template: é só uma dica do editor, não vai para o PDF. */}
                {isEmptyResume(content) && (
                  <p className="absolute inset-0 flex items-center justify-center px-[30mm] text-center font-sans text-[15pt]/[1.5] text-muted">
                    Preencha o formulário ao lado e o seu currículo aparece aqui.
                  </p>
                )}
              </div>
            </div>
          </TransformComponent>

          <ResumeContentControls />
        </TransformWrapper>
      </div>
    </section>
  );
};
