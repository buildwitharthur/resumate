"use client";

import { Plus } from "lucide-react";
import { ResumeCard } from "@/features/resumes/components/ui/resume-card";

export const AddResumeButton = () => {
  // TODO: criar o currículo na API e navegar para /resumes/[id].
  const handleCreate = () => {};

  return (
    <ResumeCard
      title="Criar currículo"
      description="Comece do zero"
      icon={Plus}
      onClick={handleCreate}
    />
  );
};
