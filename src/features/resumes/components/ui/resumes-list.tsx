import { AddResumeButton } from "@/features/resumes/components/ui/add-resume-button";
import { ResumeCard } from "@/features/resumes/components/ui/resume-card";
import type { ResumeAccent } from "@/shared/constants/resume-accents";

type ResumeSummary = {
  id: string;
  title: string;
  updatedAt: string;
  accent: ResumeAccent;
};

// TODO: trocar pelos currículos do usuário quando a API estiver pronta.
const mockResumes: ResumeSummary[] = [
  { id: "1", title: "Desenvolvedor Front-end", updatedAt: "há 20 minutos", accent: "mate" },
  { id: "2", title: "Engenheiro de Software — Inglês", updatedAt: "há 2 dias", accent: "navy" },
  { id: "3", title: "Product Designer", updatedAt: "há 3 semanas", accent: "terracotta" },
];

export const ResumesList = () => {
  return (
    <ul
      role="list"
      className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] sm:gap-x-6"
    >
      <li>
        <AddResumeButton />
      </li>

      {mockResumes.map(({ id, title, updatedAt, accent }) => (
        <li key={id}>
          <ResumeCard
            href={`/resumes/${id}`}
            title={title}
            description={`Editado ${updatedAt}`}
            accent={accent}
          />
        </li>
      ))}
    </ul>
  );
};
