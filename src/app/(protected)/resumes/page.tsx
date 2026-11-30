import type { Metadata } from "next";
import { ResumesPage } from "@/features/resumes/components/pages";

export const metadata: Metadata = {
  title: "Meus currículos",
  description:
    "Gerencie, edite e baixe todos os seus currículos em um só lugar.",
  robots: { index: false, follow: false },
};

export default ResumesPage;
