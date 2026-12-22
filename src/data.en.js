// ============================================================
//  VERSÃO EM INGLÊS. Sobrescreve só os textos de data.js.
//  Imagens, links e tags continuam vindo de data.js.
//  Projetos são ligados pelo título em português (chave).
// ============================================================

export const profileEn = {
  role: 'Front-end Developer',
  location: 'Brasília, Brazil',
  headline: 'Interfaces that work well and look good.',
  intro:
    'Front-end developer at Poder360. I work with React, Next.js and Vue.js on systems, pages and data-driven interfaces.',
  status: 'Open to roles in Brasília (on-site/hybrid) and remote',
  about: [
    'I work as a front-end developer at Poder360, in Brasília, with React, Next.js and Vue.js. I have done a bit of everything: landing pages, internal systems, subscriptions and checkout, institutional pages and a monitoring system with interactive maps. When a project calls for it, I also work with PHP, WordPress and Python back ends.',
    'Before front-end, I went through full stack and data science bootcamps and interned in high-tech criminal forensics at the Federal District Civil Police. I am still studying Computer Science. I read and write technical documentation in English.',
  ],
  facts: [
    { label: 'Currently', value: 'Front-end Developer at Poder360' },
    { label: 'Degree', value: 'Computer Science, 2027' },
    { label: 'Languages', value: 'Portuguese and technical English' },
  ],
}

export const stackEn = {
  groups: ['Front-end', 'Styling', 'Also use', 'Tools'],
  items: {
    'Design responsivo': 'Responsive design',
    'Git e GitHub': 'Git and GitHub',
  },
}

export const experienceEn = [
  {
    role: 'Front-end Developer',
    period: 'Jun 2025 — present',
    place: 'Brasília · On-site',
    points: [
      'I build and maintain interfaces and pages with React, Next.js and Vue.js.',
      'I lead the refinement and refactoring of a monitoring system with interactive maps (Leaflet) and public data visualization.',
      'I built landing pages for Poder Monitor, Poder Drive, special projects, Branded Content, Sponsored Content, the Power Generation Dashboard and the trainee program sign-ups, in React, PHP and JavaScript.',
      'I built the campaign system for the OPEC team with Next.js and styled-components, and the subscription donation system with Vue.js and Tailwind CSS.',
      'I maintain WordPress pages and PHP code, and work on the back end whenever needed.',
      'I work closely with the editorial and sales teams to meet deadlines.',
    ],
  },
  {
    role: 'Ad Ops',
    period: 'Mar 2025 — May 2025',
    place: 'Brasília · On-site',
    points: [
      'I worked in ad operations, publishing and monitoring campaigns on Google Ad Manager, with delivery and performance reports.',
      'Whenever I had the chance, I joined front-end projects, building responsive interfaces with HTML, CSS, JavaScript and React/Next.js.',
    ],
  },
  {
    company: 'Federal District Civil Police (PCDF)',
    role: 'Intern · High-Tech Criminal Forensics',
    period: 'May 2024 — Dec 2024',
    place: 'Brasília · On-site',
    points: [
      'Digital evidence analysis, data recovery, malware, metadata and network analysis, and standardization of technical reports using forensic tools.',
    ],
  },
]

export const projectsEn = {
  Uniti: {
    subtitle: 'Connecting families and schools',
    context: 'Orion Bootcamp · New Rizon',
    summary:
      "A platform that creates a space for interaction between teachers, guardians and school administrators. Teachers record each student's IDP (Individual Development Plan), and guardians follow their children's progress. I was the only front-end developer on the team, working with 2 POs and 2 back-end developers, over 2 months of weekly deliveries.",
    highlights: [
      'Role-based route guards (administrator, teacher, guardian)',
      'Back-end API integration using Docker, MySQL and Postman',
      'Weekly code review and daily meetings with the team',
    ],
  },
  'Poder Drive': {
    subtitle: 'Landing page for the monitoring and newsletter product',
    summary:
      'Landing page for Poder Drive, a platform to follow the government, Congress and the Judiciary in a single dashboard. I also built the page for the former Poder Monitor, which was merged into Drive and is now part of this same page.',
  },
  'Painel: geração de energia': {
    title: 'Dashboard: power generation',
    subtitle: 'The stability of the Brazilian system in real time',
    summary:
      "Special page in partnership with Eneva, with an analysis of how thermal generation ensures the country's energy security, based on ONS data. The highlight is the 3D map of Brazil at the top.",
    tags: ['JavaScript', 'Data visualization'],
  },
  'Projetos especiais': {
    title: 'Special projects',
    subtitle: "Your brand's content with Poder360's editorial excellence",
    summary:
      "Institutional landing page for the special projects area, presenting solutions, numbers, cases and clients for brands that want to produce content with the newspaper's rigor.",
  },
  'Conteúdo de marca': {
    title: 'Branded content',
    subtitle: 'Institutional page',
    summary:
      'Landing page explaining the branded content format, with a mosaic of cases, partners and a fixed quote-request button.',
  },
  'Conteúdo patrocinado': {
    title: 'Sponsored content',
    subtitle: 'Institutional page',
    summary:
      'Landing page for the division of content paid for by partners and supporters, with the same visual language as the branded content page.',
  },
  'Programa de Trainees 2025': {
    title: 'Trainee Program 2025',
    subtitle: 'Sign-up page for the 1st trainee program',
    badge: 'Closed',
    summary:
      "Promotion and sign-up landing page for Poder360's 1st Trainee Program (Brasília, February 3 to April 30, 2025), focused on coverage of agribusiness, energy, infrastructure and health. The page went offline after the program ended.",
  },
  'Poder Monitor': {
    subtitle: 'Original landing page',
    badge: 'Discontinued',
    summary:
      'The first Poder Monitor landing page, which I developed. The product was merged into Poder Drive and the page went offline, but it stays here as a record of the work.',
  },
  'Sistema de campanhas': {
    title: 'Campaign system',
    subtitle: 'Internal tool for the OPEC team',
    context: 'Poder360 · internal use',
    summary:
      "OPEC team's tool to follow campaigns in Google Ad Manager: audience metrics, delivery checks and reports for the advertiser.",
  },
  'Doações por assinatura': {
    title: 'Subscription donations',
    subtitle: 'Recurring subscription flow',
    summary:
      'Subscription donations, monthly or yearly, with three plans that give early access to content and to Poder360 products.',
  },
  'Monitoramento de repasses federais': {
    title: 'Federal transfers monitoring',
    subtitle: 'Public data on interactive maps',
    context: 'Poder360 · in progress',
    summary:
      'Product under development, still confidential. I work on refining and refactoring a public data visualization system with interactive maps.',
    tags: ['JavaScript', 'Interactive maps'],
  },
  'Teste de Temperamentos': {
    title: 'Temperament Test',
    subtitle: 'Find out your temperament in 3 minutes',
    context: 'Freelance',
    summary:
      'Freelance for a gospel influencer: a test that reveals your temperament (choleric, melancholic, phlegmatic or sanguine). Paid product.',
  },
  'Análise do e-commerce Olist': {
    title: 'Olist e-commerce analysis',
    subtitle: 'Exploratory data analysis in Python',
    context: 'Compass UOL · Data Science scholarship',
    summary:
      'Exploratory analysis in Python of about 100,000 Olist orders (2016–2018): revenue by category and seller, price variation, and the relationship between reviews and sales.',
  },
}

export const educationEn = [
  { title: 'Computer Science', place: 'Estácio', period: '2023 — 2027', note: "Bachelor's degree" },
  { title: 'Full Stack Development', place: 'Vai na Web', period: '2024 — 2025', note: 'Program with technical classes, mentoring and project delivery' },
  { title: 'Orion Bootcamp · Front-end', place: 'New Rizon', period: '2024', note: 'School system in Angular, with code review and agile routine' },
  { title: 'Data Science', place: 'Compass UOL', period: '2024', note: 'AWS, Python, NumPy and more' },
]

export const certificationsEn = [
  'Full Stack Development · Vai na Web (2025)',
  'Front-end Development · New Rizon (2024)',
  'Front-end Program: HTML, CSS, JavaScript, React and more · Udemy (2024)',
  'Modern Web Development · Udemy (2023)',
  'Git and GitHub from basic to advanced · Udemy (2023)',
  'Python, Pandas, SQL, PySpark and Machine Learning · Udemy (2024)',
  'D&A AWS · Data Science · Udemy x Compass UOL (2024)',
]
