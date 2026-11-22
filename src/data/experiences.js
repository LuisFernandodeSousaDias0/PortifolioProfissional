// Experiências (acadêmicas, profissionais, eventos, open source...).
// Cada item: instituição, cargo/atividade, período e descrição em PT e EN.
const experiences = [
  {
    id: 'puc',
    institution: 'PUC Minas',
    role: { pt: 'Graduação em Engenharia de Software', en: 'Software Engineering degree' },
    period: { pt: '2026 até hoje', en: '2026 to present' },
    description: {
      pt: 'No 2º período. Estudo programação, algoritmos, lógica, desenvolvimento web e engenharia de software, com projetos práticos em equipe a cada semestre.',
      en: 'In my 2nd semester. I study programming, algorithms, logic, web development and software engineering, with hands-on team projects every semester.',
    },
    tags: ['Java', 'Algoritmos', 'Desenvolvimento Web'],
  },
  {
    id: 'projetos-academicos',
    institution: 'PUC Minas',
    role: { pt: 'Desenvolvedor em projetos acadêmicos', en: 'Developer on academic projects' },
    period: { pt: '2026', en: '2026' },
    description: {
      pt: 'Desenvolvo aplicações web em equipe usando sprints, modelagem UML, versionamento com Git e GitHub e deploy em nuvem.',
      en: 'I build web applications in teams using sprints, UML modeling, version control with Git and GitHub, and cloud deployment.',
    },
    tags: ['Scrum', 'UML', 'Git', 'Deploy'],
  },
  {
    id: 'estudos',
    institution: { pt: 'Estudos independentes', en: 'Self-study' },
    role: { pt: 'Aprendizado contínuo', en: 'Continuous learning' },
    period: { pt: '2026 até hoje', en: '2026 to present' },
    description: {
      pt: 'Estudo por conta própria Java, JavaScript, React, terminal e inglês para complementar a faculdade.',
      en: 'I study Java, JavaScript, React, the terminal and English on my own to complement my degree.',
    },
    tags: ['JavaScript', 'React', 'Terminal', 'Inglês'],
  },
]

export default experiences
