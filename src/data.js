// ============================================================
//  TODO O CONTEÚDO DO SITE ESTÁ AQUI. Edite este arquivo e pronto.
// ============================================================

export const profile = {
  name: 'Suzane Nascimento',
  role: 'Desenvolvedora Front-end',
  location: 'Brasília, DF',
  headline: 'Interfaces que funcionam bem e ficam bonitas.',
  intro:
    'Desenvolvedora front-end no Poder360. Trabalho com React, Next.js e Vue.js em sistemas, páginas e interfaces com dados.',
  status: 'Aberta a vagas em Brasília (presencial/híbrido) e remoto',
  about: [
    'Trabalho como desenvolvedora front-end no Poder360, com React, Next.js e Vue.js. Já fiz de tudo um pouco: landing pages, sistemas internos, assinaturas e checkout, páginas institucionais e um sistema de monitoramento com mapas interativos. Quando o projeto pede, também mexo com PHP, WordPress e back-end em Python.',
    'Antes do front-end passei por bootcamps de full stack e de ciência de dados, e estagiei na perícia criminal tecnológica da Polícia Civil do DF. Sigo cursando Ciência da Computação. Leio e escrevo documentação técnica em inglês.',
  ],
  facts: [
    { label: 'Atualmente', value: 'Desenvolvedora Front-end no Poder360' },
    { label: 'Graduação', value: 'Ciência da Computação, 2027' },
    { label: 'Idiomas', value: 'Português e inglês técnico' },
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/mariasuzane/',
    github: 'https://github.com/sdesuzane',
    // O e-mail NÃO fica no código. O formulário de contato envia pelo Formspree,
    // que encaminha para o seu e-mail. Para trocar de formulário, mude a URL abaixo.
    formEndpoint: 'https://formspree.io/f/mwlbrjkk',
  },
}

// ---- Números do card em "Sobre": tudo calculado sozinho ----
// Mês de entrada no Poder360 (AAAA-MM): o tempo de casa se atualiza sozinho.
export const tenureSince = '2025-03'
// Frameworks que você usa: ao adicionar um aqui, o card conta e lista automaticamente.
export const frameworks = ['React', 'Next.js', 'Vue.js', 'Angular']
// Data da formatura (AAAA-MM-DD): a partir dela o card muda para "Graduada".
export const graduationDate = '2027-03-30'

export const stack = [
  { group: 'Front-end', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Estilo', items: ['Tailwind CSS', 'styled-components', 'Design responsivo'] },
  { group: 'Também uso', items: ['PHP', 'WordPress', 'Python', 'FastAPI', 'PostgreSQL / PostGIS', 'Leaflet', 'Jinja2'] },
  { group: 'Ferramentas', items: ['Git e GitHub', 'Docker', 'Postman', 'MySQL', 'Google Ad Manager'] },
]

export const experience = [
  {
    company: 'Poder360',
    role: 'Desenvolvedora Front-end',
    period: 'jun. 2025 — atual',
    place: 'Brasília · Presencial',
    points: [
      'Desenvolvo e mantenho interfaces e páginas com React, Next.js e Vue.js.',
      'Lidero o refinamento e a refatoração de um sistema de monitoramento com mapas interativos (Leaflet) e visualização de dados públicos.',
      'Desenvolvi landing pages do Poder Monitor, Poder Drive, projetos especiais, Conteúdo de Marca, Conteúdo Patrocinado, Painel de Geração de Energia e inscrições do programa de trainees, em React, PHP e JavaScript.',
      'Desenvolvi o sistema de campanhas do time de OPEC com Next.js e styled-components e o sistema de doações por assinatura com Vue.js e Tailwind CSS.',
      'Faço manutenção de páginas e código PHP no WordPress e atuo no back-end sempre que necessário.',
      'Trabalho próximo dos times editorial e comercial para cumprir prazos.',
    ],
  },
  {
    company: 'Poder360',
    role: 'Ad Ops',
    period: 'mar. 2025 — mai. 2025',
    place: 'Brasília · Presencial',
    points: [
      'Atuei como OPEC, publicando e monitorando campanhas no Google Ad Manager, com relatórios de entrega e performance.',
      'Sempre que tinha oportunidade, participava de projetos de front-end, criando interfaces responsivas com HTML, CSS, JavaScript e React/Next.js.',
    ],
  },
  {
    company: 'Polícia Civil do Distrito Federal',
    role: 'Estagiária · Perícia Criminal de Alta Tecnologia',
    period: 'mai. 2024 — dez. 2024',
    place: 'Brasília · Presencial',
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
//  carousel: true => aparece no carrossel; os demais ficam em "Ver todos"
// ------------------------------------------------------------
export const projects = [
  {
    carousel: true,
    title: 'Uniti',
    subtitle: 'Conectando famílias e escolas',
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
    links: { live: '', repo: 'https://github.com/sdesuzane/Uniti' },
  },
  {
    carousel: true,
    title: 'Poder Drive',
    subtitle: 'Landing page do produto de monitoramento e newsletter',
    year: '2025',
    context: 'Poder360',
    summary:
      'Landing page do Poder Drive, plataforma para acompanhar governo, Legislativo e Judiciário em um só painel. Também construí a página do antigo Poder Monitor, que foi unificado ao Drive e hoje faz parte desta mesma página.',
    tags: ['PHP', 'JavaScript', 'CSS'],
    image: 'projects/poder-drive.webp',
    links: { live: 'https://drive.poder360.com.br/', repo: '' },
  },
  {
    carousel: true,
    title: 'Sistema de campanhas',
    subtitle: 'Ferramenta interna para o time de OPEC',
    year: '2025',
    context: 'Poder360 · uso interno',
    summary:
      'Sistema do time de OPEC para acompanhar campanhas no Google Ad Manager: métricas de audiência, conferência da entrega e relatórios para o anunciante.',
    tags: ['Next.js', 'styled-components', 'Google Ad Manager'],
    image: 'projects/sistema-campanhas.svg',
    links: { live: '', repo: '' },
  },
  {
    carousel: true,
    title: 'Monitoramento de repasses federais',
    subtitle: 'Dados públicos em mapas interativos',
    year: '2026',
    context: 'Poder360 · em andamento',
    summary:
      'Produto em desenvolvimento, ainda confidencial. Trabalho no refinamento e na refatoração de um sistema de visualização de dados públicos com mapas interativos.',
    tags: ['JavaScript', 'Mapas interativos'],
    image: 'projects/repasses.svg',
    links: { live: '', repo: '' },
  },
  {
    carousel: true,
    title: 'Teste de Temperamentos',
    subtitle: 'Descubra o seu temperamento em 3 minutos',
    year: '2025',
    context: 'Freelance',
    summary:
      'Freela para uma influenciadora gospel: teste que revela o temperamento (colérico, melancólico, fleumático ou sanguíneo), com cálculo do resultado. Produto pago.',
    tags: ['React', 'SCSS', 'React Hooks'],
    image: 'projects/teste-temperamento.webp',
    links: { live: '', repo: 'https://github.com/sdesuzane/teste_de_temperamento' },
  },
  {
    title: 'Painel: geração de energia',
    subtitle: 'A estabilidade do sistema brasileiro em tempo real',
    year: '2025',
    context: 'Poder360 × Eneva',
    summary:
      'Página especial em parceria com a Eneva, com análise sobre como a geração térmica garante a segurança energética do país, baseada em dados do ONS. Destaque para o mapa 3D do Brasil no topo.',
    tags: ['React', 'Visualização de dados'],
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
    image: 'projects/projetos-especiais.webp',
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
    image: 'projects/trainees.webp',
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
    image: 'projects/poder-monitor.webp',
    links: { live: '', repo: '' },
  },
  {
    title: 'Doações por assinatura',
    subtitle: 'Fluxo de assinatura recorrente',
    year: '2025',
    context: 'Poder360',
    summary:
      'Doações por assinatura, mensal ou anual, com três planos que dão acesso antecipado a conteúdos e a produtos do Poder360.',
    tags: ['Vue.js', 'Tailwind CSS'],
    image: 'projects/doacao-assinatura.svg',
    links: { live: '', repo: '' },
  },
  {
    title: 'Análise do e-commerce Olist',
    subtitle: 'Análise exploratória de dados em Python',
    year: '2024',
    context: 'Compass UOL · Bolsa de Ciência de Dados',
    summary:
      'Análise exploratória em Python de cerca de 100 mil pedidos da Olist (2016–2018): receita por categoria e vendedor, variação de preços e relação entre avaliações e vendas.',
    tags: ['Python', 'Pandas', 'Seaborn', 'Jupyter'],
    image: 'projects/olist.webp',
    links: { live: '', repo: 'https://github.com/sdesuzane/Brazilian-E-Commerce-Public-Dataset-by-Olist' },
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
  'D&A AWS · Ciência de Dados · Udemy x Compass UOL (2024)',
]
