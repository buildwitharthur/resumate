"use client";

import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { ResumeContentHeader } from "./header";
import { ResumeContentControls } from "./resume-content-controls";
import { ResumeTemplate } from "./templates";
import { mockResumeContent } from "@/features/resume/constants/mock-resume-content";

export const ResumeContent = () => {
  return (
    <section
      aria-label="Conteúdo do currículo"
      className="flex h-full flex-col overflow-hidden bg-canvas"
    >
      <h2 className="sr-only">Conteúdo</h2>
      <ResumeContentHeader />

      <div className="relative min-h-0 flex-1">
        <TransformWrapper
          centerOnInit
          centerZoomedOut
          minScale={0.4}
          maxScale={3}
          initialScale={0.5}
          limitToBounds={false}
        >
          <TransformComponent wrapperStyle={{ width: "100%", height: "100%" }}>
            <ResumeTemplate data={mockResumeContent} />
          </TransformComponent>

          <ResumeContentControls />
        </TransformWrapper>
      </div>
    </section>
  );
};
