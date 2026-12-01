"use client";

import { FormProvider, useForm } from "react-hook-form";
import { defaultResumeValues } from "../../constants/default-resume-values";
import { ResumeContent } from "../ui/resume-content";
import { ResumeInfo } from "../ui/resume-info";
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
          <ResizablePanel defaultSize="36%" minSize="26%" maxSize="50%">
            <ResumeInfo />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="64%" minSize="40%">
            <ResumeContent />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>
    </FormProvider>
  );
};
