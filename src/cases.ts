// Longer project pages, one per entry, served at /projects/<slug>.
// The build also writes an HTML file for each, so shared links and search results show its own title.
import type { Link } from './data'

export type Shot = { image: string; alt: string; caption: string }

export type Case = {
  slug: string
  name: string
  kind: string
  summary: string
  facts: { label: string; value: string }[]
  links: Link[]
  cover: Shot
  sections: { title: string; body: string; points?: string[]; shots?: Shot[] }[]
}

export const cases: Case[] = [
  {
    slug: 'taan',
    name: 'Taan',
    kind: 'Open source design kit',
    summary:
      'An accessible React component kit with a look of its own. Its patterns take their cue from Dhaka cloth, woven in Nepal.',
    facts: [
      { label: 'Role', value: 'Concept and direction' },
      { label: 'Made with', value: 'React, TypeScript, CSS, Claude Code' },
      { label: 'Year', value: '2026' },
      { label: 'Licence', value: 'MIT' },
    ],
    links: [
      { label: 'See it live', href: 'https://ganeshparajuli11.github.io/taan/' },
      { label: 'Source', href: 'https://github.com/ganeshparajuli11/taan' },
    ],
    cover: { image: '/work/taan.webp', alt: 'Taan home page with a woven pattern in crimson, gold and green.', caption: 'Makhamali, the default colours' },
    sections: [
      {
        title: 'The problem',
        body: 'Screens made with AI coding tools tend to look the same: rounded cards, purple gradients and grey circles. I wanted a kit that gives developers, and the tools they code with, a different place to start.',
      },
      {
        title: 'The design',
        body: 'Every part shares a few rules, so a screen holds together without extra styling.',
        points: [
          'A name or word always weaves the same pattern. It marks people, progress and the open tab.',
          'Boxes have two stepped corners, like the edge of a woven motif, in place of rounded ones.',
          'Status is a symbol with words, never colour alone.',
          'There are three sets of colours, each with a dark mode.',
        ],
        shots: [
          { image: '/work/taan-dark.webp', alt: 'The same home page in dark mode, with pink, gold and mint patterns.', caption: 'The same page in dark mode' },
        ],
      },
      {
        title: 'The code',
        body: 'The kit has buttons, fields, tables, dialogs, tabs and more, with no runtime dependency beyond React. Developers can copy the code in with the shadcn command line tool or install it as a package.',
        points: [
          'Tests check the text and control colours against WCAG AA contrast.',
          'A rules file ships with the code and tells AI tools how to lay out a screen.',
          'Movement stops for people who ask their device for less motion.',
        ],
        shots: [
          { image: '/work/taan-components.webp', alt: 'Taan components page showing buttons in light and dark beside their code.', caption: 'Each part is shown live, in light and dark, with its code' },
        ],
      },
    ],
  },
  {
    slug: 'opennetsim',
    name: 'OpenNetSim',
    kind: 'Network simulator',
    summary: 'Build a network in the browser, configure it like real equipment, and follow each packet to see what every device decides.',
    facts: [
      { label: 'Role', value: 'Creator and maintainer' },
      { label: 'Made with', value: 'JavaScript, SVG, Claude Code' },
      { label: 'Year', value: '2026' },
      { label: 'Licence', value: 'MIT' },
    ],
    links: [{ label: 'Source', href: 'https://github.com/ganeshparajuli11/netsim' }],
    cover: { image: '/work/opennetsim.webp', alt: 'OpenNetSim workspace with a network of routers, switches and PCs.', caption: 'The workspace' },
    sections: [
      {
        title: 'The idea',
        body: 'I have taught networking, where the hard part is that packets are invisible. OpenNetSim slows them down. Step through a ping and each router or switch explains what it did with the packet, and why.',
      },
      {
        title: 'Learning by doing',
        body: 'Thirteen guided labs go from a first local network to routing, access lists and spanning tree. Each one sets up a starting network and has a button that checks the work.',
        shots: [
          { image: '/work/opennetsim-labs.webp', alt: 'List of guided labs, each with a short description and a difficulty level.', caption: 'Labs run from beginner to advanced' },
        ],
      },
      {
        title: 'How it is built',
        body: 'It is plain JavaScript with no framework, account or server. The simulation is kept apart from the screen, so the same engine runs in the browser and in the tests.',
        points: [
          'Router and switch command line with abbreviations, help and Tab completion.',
          'VLANs, DHCP, DNS, NAT, access lists, RIP and OSPF.',
          'Automated tests cover the engine and command line, and solve every lab from start to finish.',
        ],
      },
    ],
  },
  {
    slug: 'himalayan-harmony',
    name: 'Himalayan Harmony',
    kind: 'Trail-race website',
    summary: 'A race website that takes runners from course details to registration and results.',
    facts: [
      { label: 'Role', value: 'Design and build, in a team' },
      { label: 'Company', value: 'Blynt Tech' },
      { label: 'Made with', value: 'React, TypeScript, Tailwind' },
      { label: 'Year', value: '2025' },
    ],
    links: [],
    cover: { image: '/work/himalayan-harmony.webp', alt: 'Himalayan Harmony home page with large slanted type over mountains.', caption: 'Home page' },
    sections: [
      {
        title: 'The site',
        body: 'Runners need different things before, during and after a race. The site gives each its own page: course and checkpoints, registration, race pack pick-up, transport, rules, prizes and results.',
      },
      {
        title: 'The look',
        body: 'Slanted panels, heavy italic type and offset blue shadows give the pages speed. Pink marks the main action and the current page.',
        shots: [
          { image: '/work/himalayan-registration.webp', alt: 'Registration page with opening and closing dates above three race distances.', caption: 'Dates and entry fees come before the form' },
        ],
      },
      {
        title: 'Behind it',
        body: 'The course page draws the route on a map with its checkpoints and elevation. Staff have their own area for races, registrations, payments and news.',
      },
    ],
  },
]
