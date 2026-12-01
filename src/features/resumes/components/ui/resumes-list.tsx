import type { CSSProperties } from "react";
import { AddResumeButton } from "@/features/resumes/components/ui/add-resume-button";
import { ResumeCard } from "@/features/resumes/components/ui/resume-card";

type ResumeSummary = {
  id: string;
  title: string;
  updatedAt: string;
};

// TODO: trocar pelos currículos do usuário quando a API estiver pronta.
const mockResumes: ResumeSummary[] = [
  { id: "1", title: "Desenvolvedor Front-end", updatedAt: "há 20 minutos" },
  { id: "2", title: "Engenheiro de Software — Inglês", updatedAt: "há 2 dias" },
  { id: "3", title: "Product Designer", updatedAt: "há 3 semanas" },
];

/** As folhas pousam na mesa em cascata, da esquerda para a direita. */
const stagger = (index: number) => ({ "--stagger": `${80 + index * 60}ms` }) as CSSProperties;

export const ResumesList = () => {
  return (
    <ul
      role="list"
      className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))] sm:gap-x-8"
    >
      <li className="animate-rise-in" style={stagger(0)}>
        <AddResumeButton />
      </li>

      {mockResumes.map(({ id, title, updatedAt }, index) => (
        <li key={id} className="animate-rise-in" style={stagger(index + 1)}>
          <ResumeCard
            href={`/resumes/${id}`}
            seed={id}
            title={title}
            description={`Editado ${updatedAt}`}
          />
        </li>
      ))}
    </ul>
  );
};
