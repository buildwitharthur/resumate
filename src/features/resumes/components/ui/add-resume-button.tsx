"use client";

import { Plus } from "lucide-react";
import { CreateResumeDialog } from "@/features/resumes/components/ui/create-resume-dialog";
import { ResumeCard } from "@/features/resumes/components/ui/resume-card";

export const AddResumeButton = () => (
  <CreateResumeDialog
    trigger={
      <ResumeCard
        title="Criar currículo"
        description="Comece do zero"
        icon={Plus}
      />
    }
  />
);
