import type { User } from "./user-menu";
import Link from "next/link";
import { PropsWithChildren } from "react";
import { Sidebar } from "./sidebar";
import { Logo } from "@/shared/components/ui/logo";

// TODO: trocar pelo usuário da sessão quando a autenticação estiver pronta.
const mockUser: User = {
  name: "Arthur Reis",
  email: "arthur@resumate.app",
};

/** Área logada: sidebar grafite + conteúdo sobre a mesa (sk-desk), como no editor. */
export const ResumesLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex min-h-dvh flex-1">
      <Sidebar user={mockUser} />

      <div className="sk-desk flex min-w-0 flex-1 flex-col">
        {/* Só no mobile: o sidebar some e o símbolo mantém o acesso à home da área logada. */}
        <header className="sticky top-0 z-(--z-sticky) flex h-header shrink-0 items-center border-b border-default bg-surface/90 px-4 backdrop-blur-sm md:hidden">
          <Link href="/resumes" aria-label="Resumate — ir para Currículos" className="rounded-sm">
            <Logo variant="mark" className="h-8" />
          </Link>
        </header>

        <main className="flex-1 px-5 py-8 md:px-10 md:py-12">{children}</main>
      </div>
    </div>
  );
};
