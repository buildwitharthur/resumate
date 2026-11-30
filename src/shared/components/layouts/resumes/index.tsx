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

export const ResumesLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex min-h-dvh flex-1">
      <Sidebar user={mockUser} />

      {/* Mesa: onde os currículos ficam. O header é uma faixa de papel por cima. */}
      <div className="sk-desk flex min-w-0 flex-1 flex-col">
        <header className="sk-paper sticky top-0 z-(--z-sticky) flex h-header shrink-0 items-center gap-3 border-b border-default px-4 shadow-sk-band md:px-8">
          {/* No mobile o sidebar some; o símbolo mantém o acesso à home da área logada. */}
          <Link
            href="/resumes"
            aria-label="Resumate — ir para Currículos"
            className="rounded-sm md:hidden"
          >
            <Logo variant="mark" className="h-8" />
          </Link>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
};
