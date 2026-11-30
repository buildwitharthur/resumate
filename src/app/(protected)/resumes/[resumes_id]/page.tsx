import type { Metadata } from "next";
import { ResumePage } from "@/features/resume/components/pages";

export const metadata: Metadata = {
  title: "Editar currículo",
  description: "Edite os dados do seu currículo, escolha um template e baixe o PDF.",
  robots: { index: false, follow: false },
};

export default ResumePage;
