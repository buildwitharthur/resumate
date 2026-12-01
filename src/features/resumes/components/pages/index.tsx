import { ResumesList } from "@/features/resumes/components/ui/resumes-list";

export const ResumesPage = () => {
  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-10">
      <header className="flex animate-rise-in flex-col gap-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">Meus currículos</h1>
        <p className="text-sm text-secondary">Abra um currículo para editar ou baixar o PDF.</p>
      </header>

      <ResumesList />
    </div>
  );
};
