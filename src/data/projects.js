// Projetos da linha do tempo. A ordem aqui não importa: a página ordena pela data
// (do mais antigo para o mais recente).
// Imagens ficam em public/projects/. "fit: 'contain'" mostra a imagem inteira
// (bom para diagramas); "cover" preenche o espaço (bom para prints de tela).
const projects = [
  {
    id: 'catalogo-api',
    name: 'Catálogo de Produtos com API REST',
    date: '2026-11-01',
    status: { pt: 'Concluído', en: 'Completed' },
    description: {
      pt: 'Aplicação em React que consome uma API REST em Node.js para listar produtos em cards, buscar por nome e exibir os detalhes de cada item.',
      en: 'A React app that consumes a Node.js REST API to list products as cards, search by name and show the details of each item.',
    },
    highlights: {
      pt: [
        'Estado e requisições com useState e useEffect',
        'Busca filtrando a lista em tempo real',
        'Telas para carregamento, lista vazia e erro da API',
      ],
      en: [
        'State and requests with useState and useEffect',
        'Search that filters the list in real time',
        'Screens for loading, empty list and API errors',
      ],
    },
    technologies: ['React', 'Vite', 'JavaScript', 'Node.js', 'API REST'],
    repo: 'https://github.com/LuisFernandodeSousaDias0/AtividadeReactEApi',
    images: [
      { src: '/projects/api-produtos.jpg', alt: { pt: 'Lista de produtos carregada da API', en: 'Product list loaded from the API' }, fit: 'cover' },
      { src: '/projects/api-produtos-detalhes.jpg', alt: { pt: 'Detalhes de um produto', en: 'Product details' }, fit: 'contain' },
    ],
  },
  {
    id: 'aluguel-automoveis',
    name: 'Sistema de Aluguel de Automóveis',
    date: '2026-11-16',
    status: { pt: 'Em desenvolvimento', en: 'In progress' },
    description: {
      pt: 'Sistema web para gestão de pedidos de aluguel de carros. Clientes fazem pedidos, empresas e bancos analisam a parte financeira e bancos podem conceder contratos de crédito.',
      en: 'A web system to manage car rental requests. Clients place requests, companies and banks review the financial side and banks can grant credit contracts.',
    },
    highlights: {
      pt: [
        'Modelagem com casos de uso e histórias de usuário',
        'Diagrama de classes do domínio',
        'Desenvolvido em sprints, com versionamento no GitHub',
      ],
      en: [
        'Modeling with use cases and user stories',
        'Domain class diagram',
        'Built in sprints, versioned on GitHub',
      ],
    },
    technologies: ['UML', 'Casos de uso', 'Histórias de usuário', 'Scrum', 'Git'],
    repo: 'https://github.com/LuisFernandodeSousaDias0/SistemaWeb-AluguelAutom-veis',
    images: [
      { src: '/projects/aluguel-casos-de-uso.png', alt: { pt: 'Diagrama de casos de uso', en: 'Use case diagram' }, fit: 'contain', light: true },
      { src: '/projects/aluguel-classes.png', alt: { pt: 'Diagrama de classes', en: 'Class diagram' }, fit: 'contain', light: true },
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfólio Profissional',
    date: '2026-11-22',
    status: { pt: 'Publicado', en: 'Live' },
    description: {
      pt: 'Este site. Portfólio bilíngue e responsivo, com linha do tempo de projetos e formulário de contato que envia e-mail.',
      en: 'This website. A bilingual, responsive portfolio with a project timeline and a contact form that sends email.',
    },
    highlights: {
      pt: [
        'Troca de idioma PT/EN com Context API',
        'Formulário com validação e envio pelo EmailJS',
        'Layout responsivo, acessível e publicado na Vercel',
      ],
      en: [
        'PT/EN language switch with the Context API',
        'Form with validation, sent through EmailJS',
        'Responsive, accessible layout deployed on Vercel',
      ],
    },
    technologies: ['React', 'Vite', 'React Router', 'Motion', 'EmailJS', 'Vercel'],
    repo: 'https://github.com/LuisFernandodeSousaDias0/PortifolioProfissional',
    images: [
      { src: '/projects/portfolio.png', alt: { pt: 'Página inicial do portfólio', en: 'Portfolio home page' }, fit: 'cover' },
    ],
  },
]

export default projects
