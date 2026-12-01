"use client";

import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { ResumeContentHeader } from "./header";
import { ResumeContentControls } from "./resume-content-controls";
import { ResumeTemplate } from "./templates";
import { mockResumeContent } from "@/features/resume/constants/mock-resume-content";

export const ResumeContent = () => {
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
        >
          <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
            {/* Respiro em volta da folha: o "ajustar à tela" mede este bloco. */}
            <div className="p-16 pb-36">
              <div className="animate-sheet-in shadow-paper">
                <ResumeTemplate data={mockResumeContent} />
              </div>
            </div>
          </TransformComponent>

          <ResumeContentControls />
        </TransformWrapper>
      </div>
    </section>
  );
};
