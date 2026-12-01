"use client";

import { CreateResumeDialog } from "@/features/resumes/components/ui/create-resume-dialog";
import { NewResumeCard } from "@/features/resumes/components/ui/resume-card";

export const AddResumeButton = () => <CreateResumeDialog trigger={<NewResumeCard />} />;
