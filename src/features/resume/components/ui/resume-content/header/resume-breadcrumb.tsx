import { ChevronRight } from "lucide-react";
import Link from "next/link";

export const ResumeBreadcrumb = () => {
  return (
    <nav aria-label="Navegação" className="min-w-0">
      <ol className="flex items-center gap-1.5 text-sm">
        <li className="flex shrink-0">
          <Link
            href="/resumes"
            className="rounded-sm px-1 py-0.5 text-muted transition-colors hover:text-primary"
          >
            Currículos
          </Link>
        </li>
        <li aria-hidden className="flex shrink-0 text-muted">
          <ChevronRight className="size-3.5" />
        </li>
        <li aria-current="page" className="truncate font-semibold text-primary">
          Título do currículo
        </li>
      </ol>
    </nav>
  );
};
