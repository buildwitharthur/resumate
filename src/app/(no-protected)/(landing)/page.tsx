import type { Metadata } from "next";
import { LandingPage } from "@/features/landing/components/pages";

export const metadata: Metadata = {
  title: { absolute: "Resumate — Seu currículo pronto em minutos" },
  description:
    "Crie um currículo profissional em minutos: escolha um template, preencha seus dados e baixe o PDF pronto.",
  alternates: { canonical: "/" },
};

export default LandingPage;
