import { House } from "lucide-react";
import Link from "next/link";

export const ResumeBreadcrumb = () => {
  return (
    <nav aria-label="Navegação" className="min-w-0">
      <ol className="flex items-center gap-2 text-sm">
        <li className="flex">
          <Link
            href="/resumes"
            aria-label="Voltar para Currículos"
            className="rounded-sm text-muted transition-colors hover:text-primary"
          >
            <House aria-hidden className="size-icon-sm" />
          </Link>
        </li>
        <li aria-hidden className="text-muted">
          /
        </li>
        <li aria-current="page" className="truncate font-semibold text-primary">
          Título do currículo
        </li>
      </ol>
    </nav>
  );
};
