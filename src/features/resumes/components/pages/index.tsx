import { ResumesList } from "@/features/resumes/components/ui/resumes-list";

export const ResumesPage = () => {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Meus currículos</h1>
        <p className="text-sm text-secondary">Abra um currículo para editar ou baixar o PDF.</p>
      </header>

      <ResumesList />
    </div>
  );
};
