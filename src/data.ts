// All portfolio content lives here, so copy can be edited without touching layout code.

export const profile = {
  name: 'Ganesh Parajuli',
  firstName: 'Ganesh',
  role: 'Full-stack developer & product designer',
  location: 'Kathmandu, Nepal',
  timezone: 'Asia/Kathmandu',
  email: 'parajuliganesh44@gmail.com',
  cv: '/ganesh-parajuli-cv.pdf',
  links: {
    github: 'https://github.com/ganeshparajuli11',
    linkedin: 'https://www.linkedin.com/in/ganesh-parajuli',
    instagram: 'https://www.instagram.com/ganeshparajuli44',
  },
}

export const intro =
  'I design and build web and mobile products end to end, from the first Figma frame to the production API.'

export const bio = [
  'I started in UI/UX and grew into leading design teams, then moved into engineering so I could ship what I design. Today I work across the whole product: research, interface design, React and TypeScript frontends, Node.js and MongoDB backends, and Flutter apps.',
  'I also teach cybersecurity, which shapes how I build: I think like an attacker early, so the products I ship are secure by design and not patched later.',
]

export const stats = [
  { value: 3, suffix: '+', label: 'years shipping products' },
  { value: 6, suffix: '+', label: 'products built end to end' },
  { value: 3, suffix: '+', label: 'teams led' },
]

export type Role = {
  title: string
  company: string
  location: string
  date: string
  bullets: string[]
}

export const experiences: Role[] = [
  {
    title: 'Full Stack Developer & Product Designer',
    company: 'Blynt Tech',
    location: 'Kathmandu',
    date: 'Jun 2025 – Mar 2026',
    bullets: [
      'Designed and built HimalayanUltra, a trail-racing platform with event listings, registrations and winner highlights.',
      'Designed and built RaceTiming, a company website with service discovery and inquiry flows.',
      'Built a Flutter hospital app for booking appointments, viewing reports, managing medication and finding nearby hospitals.',
    ],
  },
  {
    title: 'UI/UX Designer',
    company: 'FlipIQ',
    location: 'Kathmandu',
    date: 'Sep 2025 – Dec 2025',
    bullets: [
      'Designed a real-estate platform that connects buyers, sellers and agents.',
      'Delivered the flows for uploading listings and for buying and selling property.',
      'Worked with the team to fit the UX to real-estate product requirements.',
    ],
  },
  {
    title: 'UI/UX Designer → Design Lead → UX Lead',
    company: 'Void Nepal · Codynn',
    location: 'Kathmandu',
    date: 'Jun 2022 – Mar 2025',
    bullets: [
      'Grew from UI/UX designer to leading the design team across web and mobile products.',
      'Ran research, journey mapping, prototyping and usability testing to raise adoption and retention.',
      'Built and maintained a design system that cut design-to-development turnaround.',
      'Mentored junior designers and set up the hand-off workflow with engineering.',
    ],
  },
]

export type Project = {
  name: string
  year: string
  kind: string
  summary: string
  tags: string[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'ScriptRecorder',
    year: '2026',
    kind: 'macOS app · Open source',
    summary:
      'A native screen recorder with a teleprompter and notes panel that stay invisible in the recording. Full screen, window or region capture, camera bubble, pause and resume.',
    tags: ['Swift', 'ScreenCaptureKit', 'SwiftUI', 'MIT'],
    links: [
      { label: 'Source', href: 'https://github.com/ganeshparajuli11/solveyourscreen-' },
      { label: 'Website', href: 'https://ganeshparajuli11.github.io/solveyourscreen-/' },
    ],
  },
  {
    name: 'HimalayanUltra',
    year: '2025',
    kind: 'Web platform · Design & build',
    summary:
      'Trail-racing platform for discovering events, registering runners and celebrating winners.',
    tags: ['Product design', 'Full stack'],
  },
  {
    name: 'Hospital app',
    year: '2025',
    kind: 'Mobile app · Flutter',
    summary:
      'Patients book appointments, read their reports, manage medication and find the nearest hospital.',
    tags: ['Flutter', 'Mobile UX'],
  },
  {
    name: 'FlipIQ',
    year: '2025',
    kind: 'Real-estate SaaS · UX',
    summary: 'Listing, buying and selling flows for a platform that connects buyers, sellers and agents.',
    tags: ['UX research', 'Product design'],
  },
  {
    name: 'RaceTiming',
    year: '2025',
    kind: 'Company website · Design & build',
    summary: 'Company site with clear service discovery and an inquiry flow that turns visitors into leads.',
    tags: ['Web design', 'Frontend'],
  },
]

export type SkillGroup = {
  key: 'frontend' | 'design' | 'backend' | 'mobile'
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    key: 'frontend',
    label: 'Frontend',
    items: ['TypeScript & JavaScript', 'React & MERN Stack', 'Front-end Engineering', 'Responsive & Accessible Design'],
  },
  {
    key: 'design',
    label: 'Design',
    items: ['UI/UX Design & Prototyping', 'Design Systems & Style Guides', 'User Research', 'Figma'],
  },
  {
    key: 'backend',
    label: 'Backend',
    items: ['Node.js & Express', 'MongoDB & REST APIs', 'Back-end Integration'],
  },
  {
    key: 'mobile',
    label: 'Mobile',
    items: ['Flutter App Development', 'iOS & Android', 'Swift for macOS'],
  },
]

export const marquee = [
  'TypeScript',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'REST APIs',
  'Flutter',
  'Swift',
  'Figma',
  'Design Systems',
  'GSAP',
]

export const paper = {
  title: 'Predicting Movie Revenue Using Multivariate Big Data Analytics',
  subtitle: 'A case study in the film industry',
  authors: 'Ganesh Parajuli, Mandip Raut',
  institution: 'Herald College, Kathmandu',
  year: '2024',
  abstract:
    'Forecasting a film’s box-office revenue is hard because budgets, audience taste and market dynamics interact. This study analyses 10,387 films released between 1980 and 2023 and compares Multiple Linear Regression with a Random Forest Regressor. Budget, popularity and vote count are the strongest predictors.',
  results: [
    { label: 'Random Forest', r2: 0.66 },
    { label: 'Linear Regression', r2: 0.5 },
  ],
  tags: ['Big data', 'Machine learning', 'Random Forest', 'Regression'],
  pdf: '/2331188_Ganesh_Parajuli.pdf',
}

export const education = [
  { title: 'BSc (Hons) Computer Science', place: 'Herald College, Kathmandu', date: '2022 – 2025' },
  { title: 'UI/UX Design Training', place: 'Mindrisers Institute of Technology', date: '2022' },
]
