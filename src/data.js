// ============================================================
//  TODO O CONTEÚDO DO SITE ESTÁ AQUI. Edite este arquivo e pronto.
// ============================================================

export const profile = {
  name: 'Suzane Nascimento',
  role: 'Desenvolvedora Front-end',
  location: 'Brasília, DF',
  headline: 'Interfaces que funcionam bem e ficam bonitas.',
  intro:
    'Desenvolvedora front-end no Poder360. Levo landing pages e sistemas web do código à publicação, em parceria com design, com React, Next.js e Vue.js.',
  status: 'Aberta a vagas em Brasília (presencial/híbrido) e remoto',
  about: [
    'Sou desenvolvedora front-end no Poder360, em Brasília. Desenvolvo landing pages e sistemas web do código à publicação, em parceria com o time de design e sob supervisão técnica. Também atuo com PHP e WordPress quando o projeto pede, e entro no back-end quando é preciso.',
    'Minha trajetória passou por bootcamps, perícia criminal tecnológica na Polícia Civil do DF e ciência de dados antes de chegar ao front-end. Isso me deu o hábito de investigar a fundo, documentar bem e cuidar do detalhe. Leio e escrevo documentação técnica em inglês.',
  ],
  facts: [
    { label: 'Atualmente', value: 'Front-end Jr. II no Poder360' },
    { label: 'Graduação', value: 'Ciência da Computação, 2027' },
    { label: 'Idiomas', value: 'Português e inglês técnico' },
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/mariasuzane/',
    // TODO: coloque seu usuário do GitHub (ex.: 'https://github.com/seuusuario')
    github: 'https://github.com/sdesuzane',
    // TODO: coloque seu e-mail público (ex.: 'voce@email.com')
    email: '',
  },
}

export const stats = [
  { value: '1a10m', label: 'no Poder360' },
  { value: '4', label: 'frameworks: React, Next, Vue, Angular' },
  { value: '2027', label: 'formatura em Ciência da Computação' },
]

export const stack = [
  { group: 'Front-end', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Estilo', items: ['Tailwind CSS', 'styled-components', 'Design responsivo'] },
  { group: 'Também uso', items: ['PHP', 'WordPress', 'Python', 'FastAPI', 'PostgreSQL / PostGIS', 'Leaflet', 'Jinja2'] },
  { group: 'Ferramentas', items: ['Git e GitHub', 'Docker', 'Postman', 'MySQL', 'Google Ad Manager'] },
]

export const experience = [
  {
    company: 'Poder360',
    role: 'Front-end Developer Jr. II',
    period: 'jan. 2026 — atual',
    place: 'Brasília · Presencial',
    points: [
      'Desenvolvo e mantenho landing pages e interfaces com React, Next.js e Vue.js, com supervisão técnica e validação do time de design.',
      'Lidero o refinamento e a refatoração de um sistema de monitoramento com mapas interativos (Leaflet) e visualização de dados públicos.',
      'Atuo no back-end sempre que necessário.',
    ],
  },
  {
    company: 'Poder360',
    role: 'Desenvolvedora Front-end Jr.',
    period: 'jun. 2025 — dez. 2025',
    place: 'Brasília · Híbrido',
    points: [
      'Landing pages do Poder Monitor, Poder Drive, projetos especiais e inscrições do programa de trainees, em React, PHP e JavaScript.',
      'Sistema de campanhas do time de OPEC com Next.js e styled-components.',
      'Sistema de doações por assinatura com Vue.js e Tailwind CSS.',
      'Manutenção de páginas e código PHP no WordPress, incluindo fluxos de checkout com meios de pagamento.',
      'Trabalho conjunto com design, editorial e comercial para cumprir prazos.',
    ],
  },
  {
    company: 'Poder360',
    role: 'Ad Ops | Desenvolvedora front-end',
    period: 'mar. 2025 — mai. 2025',
    place: 'Brasília · Híbrido',
    points: [
      'Publicação e monitoramento de campanhas no Google Ad Manager, com relatórios de entrega e performance.',
      'Interfaces responsivas com HTML, CSS, JavaScript e React/Next.js, integradas a plataformas de publicidade.',
    ],
  },
  {
    company: 'Polícia Civil do Distrito Federal',
    role: 'Estagiária · Perícia Criminal de Alta Tecnologia',
    period: 'mai. 2024 — dez. 2024',
    place: 'Brasília',
    points: [
      'Análise de evidências digitais, recuperação de dados, análise de malwares, metadados e redes, e padronização de relatórios técnicos com ferramentas forenses.',
    ],
  },
]

// ------------------------------------------------------------
//  PROJETOS — é só preencher.
//  image: coloque o arquivo em /public/projects/ e use '/projects/nome.png'
//         (sem imagem, aparece um placeholder com gradiente)
//  summary: o resumo do que é
//  links: { live: 'url do site', repo: 'url do repositório' }
//  featured: true => aparece grande no topo
// ------------------------------------------------------------
export const projects = [
  {
    title: 'Uniti',
    subtitle: 'Conectando famílias e escolas',
    featured: true,
    year: '2024',
    context: 'Bootcamp Orion · New Rizon',
    summary:
      'Plataforma que cria um ambiente de interação entre professores, responsáveis e administradores escolares. Professores registram o PDI (Plano de Desenvolvimento Individual) de cada aluno, e os responsáveis acompanham o desenvolvimento dos filhos. Fui a única desenvolvedora front-end do time, ao lado de 2 POs e 2 devs de back-end, em 2 meses de entregas semanais.',
    highlights: [
      'Guarda de rotas por perfil (administrador, professor, responsável)',
      'Integração com APIs do back-end usando Docker, MySQL e Postman',
      'Code review semanal e daily com o time',
    ],
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Docker', 'MySQL'],
    image: 'projects/uniti.webp',
    links: { live: '', repo: 'https://lnkd.in/dm5JBiNK' },
  },
  {
    title: 'Poder Drive',
    subtitle: 'Landing page do produto de monitoramento e newsletter',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page do Poder Drive, plataforma para acompanhar governo, Legislativo e Judiciário em um só painel. Também construí a página do antigo Poder Monitor, que foi unificado ao Drive e hoje faz parte desta mesma página.',
    tags: ['React', 'JavaScript', 'CSS'],
    image: 'projects/poder-drive.webp',
    links: { live: 'https://drive.poder360.com.br/', repo: '' },
  },
  {
    title: 'Painel: geração de energia',
    subtitle: 'A estabilidade do sistema brasileiro em tempo real',
    year: '2025',
    context: 'Poder360 × Eneva',
    summary:
      'Página especial em parceria com a Eneva, com análise sobre como a geração térmica garante a segurança energética do país, baseada em dados do ONS. Destaque para o mapa 3D do Brasil no topo.',
    tags: ['JavaScript', 'Visualização de dados'],
    image: 'projects/painel-energia.webp',
    links: { live: 'https://especiais.poder360.com.br/painel-geracao-energia', repo: '' },
  },
  {
    title: 'Projetos especiais',
    subtitle: 'Conteúdos da sua marca com a excelência editorial do Poder360',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page institucional da área de projetos especiais, que apresenta soluções, números, cases e clientes para marcas que querem produzir conteúdo com o rigor do jornal.',
    tags: ['React', 'PHP', 'CSS'],
    image: 'projects/projetos-especiais.png',
    links: { live: 'https://www.poder360.com.br/projetos-especiais/', repo: '' },
  },
  {
    title: 'Conteúdo de marca',
    subtitle: 'Página institucional',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page que explica o formato de conteúdo de marca, com mosaico de cases, parceiros e botão fixo de solicitação de orçamento.',
    tags: ['React', 'PHP', 'CSS'],
    image: 'projects/conteudo-de-marca.webp',
    links: { live: 'https://www.poder360.com.br/conteudo-de-marca-institucional/', repo: '' },
  },
  {
    title: 'Conteúdo patrocinado',
    subtitle: 'Página institucional',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page da divisão de conteúdos pagos por parceiros e apoiadores, com a mesma linguagem visual da página de conteúdo de marca.',
    tags: ['React', 'PHP', 'CSS'],
    image: 'projects/conteudo-patrocinado.webp',
    links: { live: 'https://www.poder360.com.br/conteudo-patrocinado-institucional/', repo: '' },
  },
  {
    title: 'Programa de Trainees 2025',
    subtitle: 'Página de inscrições do 1º programa de trainees',
    badge: 'Encerrada',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page de divulgação e inscrições do 1º Programa de Trainees do Poder360 (Brasília, 3 de fevereiro a 30 de abril de 2025), com foco na cobertura de agro, energia, infraestrutura e saúde. A página saiu do ar após o fim do programa.',
    tags: ['React', 'PHP', 'JavaScript'],
    image: 'projects/trainees.png',
    links: { live: '', repo: '' },
  },
  {
    title: 'Poder Monitor',
    subtitle: 'Landing page original',
    badge: 'Descontinuada',
    year: '2025',
    context: 'Poder360',
    summary:
      'Primeira landing page do Poder Monitor, que eu desenvolvi. O produto foi unificado ao Poder Drive e a página saiu do ar, mas fica aqui como registro do trabalho.',
    tags: ['React', 'JavaScript', 'CSS'],
    image: 'projects/poder-monitor.png',
    links: { live: '', repo: '' },
  },
  {
    title: 'Sistema de campanhas',
    subtitle: 'Ferramenta interna para o time de OPEC',
    year: '2025',
    context: 'Poder360 · uso interno',
    summary: 'Resumo em breve.',
    tags: ['Next.js', 'styled-components'],
    image: null,
    links: { live: '', repo: '' },
  },
  {
    title: 'Doações por assinatura',
    subtitle: 'Fluxo de assinatura recorrente',
    year: '2025',
    context: 'Poder360',
    summary: 'Resumo em breve.',
    tags: ['Vue.js', 'Tailwind CSS'],
    image: null,
    links: { live: '', repo: '' },
  },
  {
    title: 'Monitoramento de repasses federais',
    subtitle: 'Emendas parlamentares, editais e repasses para municípios',
    year: '2026',
    context: 'Poder360 · em andamento',
    summary:
      'Refinamento e refatoração de um sistema com mapas interativos e visualização de dados públicos. Back-end em FastAPI e PostgreSQL/PostGIS; front-end em Jinja2, CSS e JavaScript.',
    tags: ['Leaflet', 'FastAPI', 'PostGIS', 'JavaScript'],
    image: null,
    links: { live: '', repo: '' },
  },
]
export const education = [
  { title: 'Ciência da Computação', place: 'Estácio', period: '2023 — 2027', note: 'Bacharelado' },
  { title: 'Desenvolvimento Full Stack', place: 'Vai na Web', period: '2024 — 2025', note: 'Formação com aulas técnicas, mentoria e entrega de projetos' },
  { title: 'Orion Bootcamp · Front-end', place: 'New Rizon', period: '2024', note: 'Sistema escolar em Angular, com code review e rotina ágil' },
  { title: 'Ciência de Dados', place: 'Compass UOL', period: '2024', note: 'AWS, Python, NumPy e mais' },
]

export const certifications = [
  'Desenvolvimento Full Stack · Vai na Web (2025)',
  'Desenvolvimento Front-end · New Rizon (2024)',
  'Formação Front-end: HTML, CSS, JavaScript, React e +  · Udemy (2024)',
  'Desenvolvimento Web Moderno · Udemy (2023)',
  'Git e GitHub do básico ao avançado · Udemy (2023)',
  'Python, Pandas, SQL, PySpark e Machine Learning · Udemy (2024)',
  'D&A AWS · Ciência de Dados · Udemy (2024)',
]
