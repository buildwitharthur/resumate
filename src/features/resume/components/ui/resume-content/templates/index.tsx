import type { ReactNode } from "react";
import { formatPeriod, hasText } from "@/features/resume/utils/format-resume-fields";

type ResumeTemplateProps = {
  data: ResumeContentData;
};

/** Itens recém-adicionados e ainda vazios não aparecem na folha. */
const filled = {
  experiences: (items: ResumeExperienceData[]) =>
    items.filter(
      (item) =>
        hasText(item.position, item.company, item.description, ...item.highlights),
    ),
  educations: (items: ResumeEducationData[]) =>
    items.filter((item) => hasText(item.institution, item.course, item.degree)),
  courses: (items: ResumeCourseData[]) =>
    items.filter((item) => hasText(item.name, item.institution)),
  skills: (items: ResumeSkillData[]) =>
    items.filter((item) => hasText(item.category, item.items)),
};

/** Junta só as partes preenchidas. */
const join = (separator: string, ...parts: string[]) =>
  parts.map((part) => part.trim()).filter(Boolean).join(separator);

const educationStatus = ({ endYear, inProgress }: ResumeEducationData) => {
  if (inProgress) {
    return endYear
      ? `em andamento, previsão de conclusão em ${endYear}`
      : "em andamento";
  }
  return endYear ? `concluído em ${endYear}` : "";
};

/**
 * Template único do app (ATS): uma coluna, sem foto, títulos centralizados.
 * Compacto de propósito: margem de 12mm e espaçamentos curtos para caber
 * mais conteúdo por página sem perder a leitura dos parsers.
 * Tolera dados parciais: só exibe o que estiver preenchido.
 */
export const ResumeTemplate = ({ data }: ResumeTemplateProps) => {
  const { infos, summary } = data;
  const experiences = filled.experiences(data.experiences);
  const educations = filled.educations(data.educations);
  const courses = filled.courses(data.courses);
  const skills = filled.skills(data.skills);
  const contacts = join(" | ", infos.location, infos.phone, infos.email);
  const website = infos.website.trim();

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
      {hasText(infos.fullName, infos.headline, contacts, website) && (
        <header className="flex flex-col items-center text-center">
          {hasText(infos.fullName) && (
            <h1 className="text-[22pt]/[1.15] font-bold tracking-[-0.01em]">{infos.fullName}</h1>
          )}
          {hasText(infos.headline) && (
            <p className="mt-[1mm] text-[12pt]/[1.3]">{infos.headline}</p>
          )}
          {(contacts || website) && (
            <div className="mt-[2mm] flex flex-col text-resume-meta/[1.4] text-resume-secondary">
              {contacts && <p>{contacts}</p>}
              {website && (
                <a href={`https://${website.replace(/^https?:\/\//, "")}`}>{website}</a>
              )}
            </div>
          )}
        </header>
      )}

      {hasText(summary) && (
        <TemplateSection title="Resumo">
          <p className="text-justify whitespace-pre-line">{summary.trim()}</p>
        </TemplateSection>
      )}

      {experiences.length > 0 && (
        <TemplateSection title="Histórico profissional">
          <div className="flex flex-col gap-[2.5mm]">
            {experiences.map((experience) => {
              const heading = join(" | ", experience.position, formatPeriod(experience));
              const highlights = experience.highlights.filter((highlight) => hasText(highlight));

              return (
                <section key={experience.id}>
                  {heading && (
                    <h3 className="text-resume-item-title/[1.3] font-bold uppercase">{heading}</h3>
                  )}
                  {hasText(experience.company) && (
                    <p className="font-bold">{experience.company}</p>
                  )}
                  {hasText(experience.description) && <p>{experience.description}</p>}
                  {highlights.length > 0 && (
                    <ul className="mt-[0.5mm] flex flex-col">
                      {highlights.map((highlight, index) => (
                        <li key={`${experience.id}-${index}`} className="text-justify">
                          - {highlight.trim()}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </TemplateSection>
      )}

      {educations.length > 0 && (
        <TemplateSection title="Formação acadêmica">
          <div className="flex flex-col gap-[2.5mm]">
            {educations.map((education) => {
              const heading = join(" | ", education.institution, education.degree);
              const status = educationStatus(education);

              return (
                <section key={education.id}>
                  {heading && <h3 className="text-resume-item-title/[1.3] font-bold">{heading}</h3>}
                  {hasText(education.course) && <p>{education.course}</p>}
                  {status && <p>Status: {status}</p>}
                </section>
              );
            })}
          </div>
        </TemplateSection>
      )}

      {courses.length > 0 && (
        <TemplateSection title="Cursos e certificações">
          <ul>
            {courses.map((course) => {
              const details = join(", ", course.institution, course.year);

              return (
                <li key={course.id}>
                  {hasText(course.name) && <strong>{course.name}</strong>}
                  {hasText(course.name) && details && " - "}
                  {details}
                </li>
              );
            })}
          </ul>
        </TemplateSection>
      )}

      {skills.length > 0 && (
        <TemplateSection title="Habilidades e conhecimentos">
          <ul>
            {skills.map((skill) => (
              <li key={skill.id}>
                {hasText(skill.category) && <strong>{skill.category}:</strong>} {skill.items}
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
