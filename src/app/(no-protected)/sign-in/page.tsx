import type { Metadata } from "next";
import { SignInPage } from "@/features/auth/components/pages";

const title = "Entrar";
const description =
  "Acesse sua conta no Resumate para criar, editar e baixar seus currículos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sign-in" },
  openGraph: { title, description, url: "/sign-in" },
};

export default SignInPage;
