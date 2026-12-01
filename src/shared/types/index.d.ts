/*
 * Tipos globais do Resumate. Sem import/export: este arquivo é um script
 * (não um módulo), então os tipos ficam disponíveis em todo o projeto.
 */

type ResumeImageData = {
  url: string;
  visible: boolean;
};

type ResumeInfosData = {
  fullName: string;
  headline: string;
  email: string;
  website: string;
  phone: string;
  location: string;
};

type ResumeExperienceData = {
  id: string;
  position: string;
  company: string;
  /** "MM/AAAA" */
  startDate: string;
  /** "MM/AAAA". Ignorado quando `current` é true. */
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
};

type ResumeEducationData = {
  id: string;
  institution: string;
  /** Graduação, pós-graduação, MBA, mestrado, doutorado... */
  degree: string;
  course: string;
  /** Ano de conclusão, ou previsão quando `inProgress` é true. */
  endYear: string;
  inProgress: boolean;
};

type ResumeCourseData = {
  id: string;
  name: string;
  institution: string;
  year: string;
};

type ResumeSkillData = {
  id: string;
  /** Ex.: "Idiomas", "Tecnologias". */
  category: string;
  items: string;
};

type ResumeTemplate = "ats" | "classic" | "modern" | "minimal" | "sidebar" | "executive";

type ResumeContentData = {
  image: ResumeImageData;
  infos: ResumeInfosData;
  summary: string;
  experiences: ResumeExperienceData[];
  educations: ResumeEducationData[];
  courses: ResumeCourseData[];
  skills: ResumeSkillData[];
};

type ResumeStructureData = {
  template: ResumeTemplate;
};

type ResumeData = {
  content: ResumeContentData;
  structure: ResumeStructureData;
};
