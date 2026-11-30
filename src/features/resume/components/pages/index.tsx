"use client";

import { FormProvider, useForm } from "react-hook-form";
import { defaultResumeValues } from "../../constants/default-resume-values";
import { ResumeContent } from "../ui/resume-content";
import { ResumeInfo } from "../ui/resume-info";
import { ResumeStructure } from "../ui/resume-structure";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/components/ui/primitives/resizable";

export const ResumePage = () => {
  const methods = useForm<ResumeData>({ defaultValues: defaultResumeValues });
  return (
    <FormProvider {...methods}>
      <main className="h-dvh bg-surface">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="22%" minSize="15%" maxSize="35%">
            <ResumeInfo />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="56%" minSize="30%">
            <ResumeContent />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="22%" minSize="15%" maxSize="35%">
            <ResumeStructure />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </FormProvider>
  );
};
