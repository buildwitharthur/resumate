/** Dados fictícios para o preview enquanto as seções do formulário não ficam prontas. */
export const mockResumeContent: ResumeContentData = {
  image: { url: "", visible: false },
  infos: {
    fullName: "Mariana Costa Almeida",
    headline: "Desenvolvedora Front-end Sênior",
    location: "Belo Horizonte | MG",
    phone: "(31) 98765-4321",
    email: "mariana.almeida@email.com",
    website: "linkedin.com/in/marianacostaalmeida",
  },
  summary:
    "Desenvolvedora front-end com 7 anos de experiência na construção de produtos web para os setores financeiro e de varejo. Especialista em React, TypeScript e Next.js, com foco em performance, acessibilidade e design systems. Liderei a migração de um monólito para micro front-ends que reduziu o tempo de carregamento em 40% e conduzi a criação de uma biblioteca de componentes usada por 6 squads. Busco uma posição de liderança técnica em um time de produto, onde possa elevar a qualidade da interface e apoiar o crescimento de pessoas desenvolvedoras.",
  experiences: [
    {
      id: "exp-1",
      position: "Desenvolvedora Front-end Sênior",
      company: "Banco Horizonte Digital",
      startDate: "03/2022",
      endDate: "",
      current: true,
      description:
        "Responsável pela experiência web do app de investimentos, usado por 2 milhões de clientes.",
      highlights: [
        "Liderei a migração para micro front-ends com Next.js, reduzindo o tempo de carregamento em 40%.",
        "Criei o design system interno em React e Storybook, adotado por 6 squads.",
        "Implantei testes automatizados com Vitest e Playwright, elevando a cobertura de 20% para 75%.",
        "Conduzi auditorias de acessibilidade e adequei as telas críticas ao WCAG 2.1 AA.",
      ],
    },
    {
      id: "exp-2",
      position: "Desenvolvedora Front-end Pleno",
      company: "Loja Vitrine S.A.",
      startDate: "01/2019",
      endDate: "02/2022",
      current: false,
      description:
        "Atuei no time de checkout do e-commerce, com foco em conversão e performance.",
      highlights: [
        "Redesenhei o fluxo de checkout em React, aumentando a conversão em 12%.",
        "Otimizei o Core Web Vitals das páginas de produto, levando o LCP de 4,1s para 2,2s.",
        "Integrei os meios de pagamento Pix e carteira digital ao checkout.",
      ],
    },
    {
      id: "exp-3",
      position: "Desenvolvedora Front-end Júnior",
      company: "Agência Pixel",
      startDate: "02/2017",
      endDate: "12/2018",
      current: false,
      description:
        "Desenvolvimento de sites institucionais e landing pages para clientes da agência.",
      highlights: [
        "Desenvolvi mais de 30 sites responsivos com HTML, CSS e JavaScript.",
        "Padronizei o boilerplate dos projetos com Sass e Webpack, reduzindo o tempo de setup.",
      ],
    },
  ],
  educations: [
    {
      id: "edu-1",
      institution: "PUC Minas",
      degree: "Pós-graduação",
      course: "Arquitetura de Software Distribuído",
      endYear: "2026",
      inProgress: true,
    },
    {
      id: "edu-2",
      institution: "Universidade Federal de Minas Gerais",
      degree: "Graduação",
      course: "Sistemas de Informação",
      endYear: "2018",
      inProgress: false,
    },
  ],
  courses: [
    {
      id: "course-1",
      name: "Advanced React",
      institution: "Frontend Masters",
      year: "2023",
    },
    {
      id: "course-2",
      name: "Web Accessibility",
      institution: "W3C",
      year: "2022",
    },
    {
      id: "course-3",
      name: "AWS Cloud Practitioner",
      institution: "Amazon Web Services",
      year: "2021",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Idiomas",
      items: "Português nativo, inglês avançado, espanhol intermediário",
    },
    {
      id: "skill-2",
      category: "Metodologias",
      items: "Scrum, Kanban, Design Thinking",
    },
    {
      id: "skill-3",
      category: "Ferramentas",
      items: "Figma, Storybook, Jira, Git",
    },
    {
      id: "skill-4",
      category: "Tecnologias",
      items: "React, Next.js, TypeScript, Tailwind CSS, Node.js, GraphQL",
    },
  ],
};
