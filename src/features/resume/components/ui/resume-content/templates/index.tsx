import type { ReactNode } from "react";

type ResumeTemplateProps = {
  data: ResumeContentData;
};

/**
 * Template único do app (ATS): uma coluna, sem foto, títulos centralizados.
 * Compacto de propósito: margem de 12mm e espaçamentos curtos para caber
 * mais conteúdo por página sem perder a leitura dos parsers.
 */
export const ResumeTemplate = ({ data }: ResumeTemplateProps) => {
  const { infos, summary, experiences, educations, courses, skills } = data;
  const contacts = [infos.location, infos.phone, infos.email].filter(Boolean).join(" | ");

  return (
    <article
      aria-label="Currículo"
      className={[
        "flex min-h-resume-page-height w-resume-page-width flex-col gap-[6mm]",
        "bg-resume-page p-resume-margin-compact",
        "font-[Arial,sans-serif] text-resume-body/[1.3] text-resume-primary",
        // A folha não herda os estilos de base do app (h1–h4 e links).
        "[&_:is(h1,h2,h3,a)]:text-inherit [&_:is(h1,h2,h3)]:[font-family:inherit]",
      ].join(" ")}
    >
      {/*
        Hierarquia por tamanho e cor, não por peso: Arial só tem regular e bold.
        Nome (22pt bold) → cargo (12pt regular) → contatos (9pt, cor secundária).
      */}
      <header className="flex flex-col items-center text-center">
        <h1 className="text-[22pt]/[1.15] font-bold tracking-[-0.01em]">{infos.fullName}</h1>
        {infos.headline && <p className="mt-[1mm] text-[12pt]/[1.3]">{infos.headline}</p>}
        <div className="mt-[2mm] flex flex-col text-resume-meta/[1.4] text-resume-secondary">
          {contacts && <p>{contacts}</p>}
          {infos.website && (
            <a href={`https://${infos.website.replace(/^https?:\/\//, "")}`}>{infos.website}</a>
          )}
        </div>
      </header>

      {summary && (
        <TemplateSection title="Resumo">
          <p className="text-justify">{summary}</p>
        </TemplateSection>
      )}

      {experiences.length > 0 && (
        <TemplateSection title="Histórico profissional">
          <div className="flex flex-col gap-[2.5mm]">
            {experiences.map((experience) => (
              <section key={experience.id}>
                <h3 className="text-resume-item-title/[1.3] font-bold uppercase">
                  {experience.position} | {experience.startDate} -{" "}
                  {experience.current ? "Atual" : experience.endDate}
                </h3>
                <p className="font-bold">{experience.company}</p>
                {experience.description && <p>{experience.description}</p>}
                {experience.highlights.length > 0 && (
                  <ul className="mt-[0.5mm] flex flex-col">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="text-justify">
                        - {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </TemplateSection>
      )}

      {educations.length > 0 && (
        <TemplateSection title="Formação acadêmica">
          <div className="flex flex-col gap-[2.5mm]">
            {educations.map((education) => (
              <section key={education.id}>
                <h3 className="text-resume-item-title/[1.3] font-bold">
                  {education.institution} | {education.degree}
                </h3>
                <p>{education.course}</p>
                <p>
                  Status:{" "}
                  {education.inProgress
                    ? `em andamento, previsão de conclusão em ${education.endYear}`
                    : `concluído em ${education.endYear}`}
                </p>
              </section>
            ))}
          </div>
        </TemplateSection>
      )}

      {courses.length > 0 && (
        <TemplateSection title="Cursos e certificações">
          <ul>
            {courses.map((course) => (
              <li key={course.id}>
                <strong>{course.name}</strong> - {course.institution},{" "}
                {course.year}
              </li>
            ))}
          </ul>
        </TemplateSection>
      )}

      {skills.length > 0 && (
        <TemplateSection title="Habilidades e conhecimentos">
          <ul>
            {skills.map((skill) => (
              <li key={skill.id}>
                <strong>{skill.category}:</strong> {skill.items}
              </li>
            ))}
          </ul>
        </TemplateSection>
      )}
    </article>
  );
};

type TemplateSectionProps = {
  title: string;
  children: ReactNode;
};

const TemplateSection = ({ title, children }: TemplateSectionProps) => (
  <section className="flex flex-col gap-[2.5mm]">
    <h2 className="border-b border-resume-divider pb-[0.5mm] text-center text-[11pt]/[1.3] font-bold uppercase">
      {title}
    </h2>
    {children}
  </section>
);
