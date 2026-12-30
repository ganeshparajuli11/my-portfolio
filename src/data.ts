// All portfolio content lives here, so copy can be edited without touching layout code.

export const profile = {
  name: 'Ganesh Parajuli',
  firstName: 'Ganesh',
  role: 'Designer & web developer',
  location: 'Birmingham, UK',
  timezone: 'Europe/London',
  timezoneLabel: 'UK',
  email: 'ganeshparajuli724@gmail.com',
  cv: '/ganesh-parajuli-cv.pdf',
  links: {
    github: 'https://github.com/ganeshparajuli11',
    linkedin: 'https://www.linkedin.com/in/ganesh-parajuli',
    instagram: 'https://www.instagram.com/ganeshparajuli44',
  },
}

export const intro =
  'I design social media graphics and build websites and apps, from the first Figma frame to the live product.'

export const bio = [
  'I started in UI/UX and grew into leading design teams, then moved into engineering so I could ship what I design. Today I work across the whole product: research, interface design, React and TypeScript frontends, Node.js and MongoDB backends, and Flutter apps.',
  'I have also taught networking and security, which shapes how I build: I think like an attacker early, so the products I ship are secure by design and not patched later.',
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

export type Link = { label: string; href: string }

export type Website = {
  name: string
  /** Slug of a page in cases.ts. */
  project?: string
  kind: string
  summary: string
  image: string
  /** Describes the picture when it isn't the project's home page. */
  alt?: string
  tags: string[]
  link?: Link
}

/** Projects shown with a screenshot in Work, after Taan. The first leads at full width. Screenshots are 1280 × 800 in public/work. */
export const websites: Website[] = [
  {
    name: 'Moodfirst',
    project: 'moodfirst',
    kind: 'AI design skill · Open source',
    summary:
      'Helps people who build with AI choose a look before any code is written. This perfume site is a sample made with it.',
    image: '/work/moodfirst-perfume.webp',
    alt: 'Sample perfume site: a yellow glass bottle in front of the words Low Sun.',
    tags: ['AI tools', 'Web design', 'GSAP', 'MIT'],
    link: { label: 'Open the sample', href: 'https://ganeshparajuli11.github.io/moodfirst/perfume/' },
  },
  {
    name: 'Himalayan Harmony',
    project: 'himalayan-harmony',
    kind: 'Trail-race website · Design & build',
    summary:
      'Race platform with event details, runner registration, a route map and results, built with the team at Blynt Tech.',
    image: '/work/himalayan-harmony.webp',
    tags: ['React', 'TypeScript', 'Product design'],
  },
  {
    name: 'GlassTools',
    kind: 'Web app · Design & build',
    summary: 'PDF, image and text tools that run in the browser, so files are processed on the visitor’s own device.',
    image: '/work/glasstools.webp',
    tags: ['Next.js', 'TypeScript', 'Privacy first'],
    link: { label: 'Visit site', href: 'https://glass-docs-navy.vercel.app' },
  },
  {
    name: 'The Cozy Cup',
    kind: 'Coffee brand concept · Design & build',
    summary: 'A slow, cinematic site for an imagined coffee shop, told in chapters with a sideways-scrolling drinks menu.',
    image: '/work/cozy-cup.webp',
    tags: ['Next.js', 'GSAP', 'Brand concept'],
    link: { label: 'Visit site', href: 'https://the-cozy-cups.vercel.app' },
  },
]

/** Product and web design without public screenshots, listed in Design. */
export type Project = {
  name: string
  year: string
  kind: string
  summary: string
  tags: string[]
  links?: Link[]
}

export const projects: Project[] = [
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

export type SocialPiece = {
  title: string
  format: 'Social post' | 'App store banner'
  image: string
  alt: string
  width: number
  height: number
}

/** Social media and app promotion graphics. Images live in public/social. */
export const social: SocialPiece[] = [
  {
    title: 'Python app launch',
    format: 'Social post',
    image: '/social/python-download.webp',
    alt: 'Orange square post with a phone showing the Python Programs app beside its three main features.',
    width: 1080,
    height: 1080,
  },
  {
    title: 'Throwback Thursday',
    format: 'Social post',
    image: '/social/throwback-thursday.webp',
    alt: 'Blue-framed square post about Python being inspired by Monty Python’s Flying Circus.',
    width: 1080,
    height: 1080,
  },
  {
    title: 'Did you know?',
    format: 'Social post',
    image: '/social/did-you-know.webp',
    alt: 'Lilac-framed square post with a computer, a bug and a character holding a megaphone.',
    width: 1080,
    height: 1080,
  },
  {
    title: 'Python Programs',
    format: 'App store banner',
    image: '/social/python-programs.webp',
    alt: 'Pink banner with three phones showing the Python Programs app.',
    width: 1024,
    height: 500,
  },
  {
    title: 'C Programs',
    format: 'App store banner',
    image: '/social/c-programs.webp',
    alt: 'White banner with three phones showing the C Programs app.',
    width: 1024,
    height: 500,
  },
  {
    title: 'C++ Programs',
    format: 'App store banner',
    image: '/social/cpp-programs.webp',
    alt: 'White banner with the C++ Programs app on a phone in front of two more screens.',
    width: 1024,
    height: 500,
  },
]

export type OpenSourceProject = {
  name: string
  /** Slug of a page in cases.ts. */
  project?: string
  kind: string
  summary: string
  tags: string[]
  links: Link[]
  image?: string
}

/** Public repositories with an open source licence. */
export const openSource: OpenSourceProject[] = [
  {
    name: 'OpenNetSim',
    project: 'opennetsim',
    kind: 'Network simulator · Runs in the browser',
    summary:
      'Build a network from routers, switches and PCs, configure it from a real-feeling command line, then follow every packet hop by hop. Includes thirteen guided labs.',
    image: '/work/opennetsim.webp',
    tags: ['JavaScript', 'No dependencies', 'MIT'],
    links: [{ label: 'Source', href: 'https://github.com/ganeshparajuli11/netsim' }],
  },
  {
    name: 'Script Recorder',
    kind: 'Screen recorder · Mac & Windows',
    summary: 'Records your screen while a teleprompter and notes stay visible to you and invisible in the video.',
    image: '/work/script-recorder.webp',
    tags: ['Swift', 'ScreenCaptureKit', 'MIT'],
    links: [
      { label: 'Website', href: 'https://ganeshparajuli11.github.io/solveyourscreen-/' },
      { label: 'Source', href: 'https://github.com/ganeshparajuli11/solveyourscreen-' },
    ],
  },
  {
    name: 'ClipMate',
    kind: 'Menu bar app · Mac',
    summary: 'Clipboard history, pinned texts, quick screenshots and text copied straight out of images.',
    image: '/work/clipmate.webp',
    tags: ['Swift', 'SwiftUI', 'MIT'],
    links: [
      { label: 'Website', href: 'https://ganeshparajuli11.github.io/clipmate/' },
      { label: 'Source', href: 'https://github.com/ganeshparajuli11/clipmate' },
    ],
  },
  {
    name: 'SysCtl',
    kind: 'System monitor · Windows',
    summary: 'Live memory, disk, network and graphics card use in one window, with startup control and power profiles.',
    tags: ['Python', 'MIT'],
    links: [{ label: 'Source', href: 'https://github.com/ganeshparajuli11/desktop-optimizer-windows-app' }],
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
    items: ['Social Media Graphics', 'UI/UX Design & Prototyping', 'Design Systems & Style Guides', 'User Research', 'Figma'],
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
  'Social media design',
  'Websites',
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
  { title: 'MSc Computer Science', place: 'Ulster University, UK', date: 'Expected 2027' },
  { title: 'BSc (Hons) Computer Science', place: 'Herald College, Kathmandu', date: '2022 – 2025' },
  { title: 'UI/UX Design Training', place: 'Mindrisers Institute of Technology', date: '2022' },
]
