import type { Capability, ExperienceItem, NavItem, Project, SkillGroup } from '../types/portfolio';

export const PROFILE = {
  name: 'Alex Mercer',
  role: 'Senior Full-Stack Engineer & Product Designer',
  tagline: 'Crafting resilient web platforms, design systems, and developer tools with clarity and speed.',
  location: 'San Francisco, CA',
  email: 'alex@mercer.dev',
  availability: 'Available for select advisory & product engagements',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  x: 'https://x.com',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'architecture',
    title: 'Frontend Architecture',
    description: 'Modular React & TypeScript applications engineered for maintainability, accessibility, and sub-second loads.',
    icon: 'Layers',
  },
  {
    id: 'design-systems',
    title: 'Design Systems',
    description: 'Token-driven component libraries with strict accessibility, theming, and zero-runtime overhead.',
    icon: 'Palette',
  },
  {
    id: 'backend-apis',
    title: 'Scalable APIs',
    description: 'Type-safe distributed services, edge functions, and real-time data pipelines built to handle high throughput.',
    icon: 'Server',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'pulse-analytics',
    title: 'Pulse Analytics',
    summary: 'Real-time product telemetry dashboard processing 40k+ events/sec with sub-100ms query latency.',
    description:
      'Designed and built an end-to-end telemetry platform featuring customizable funnel builders, anomaly alerts, and a virtualized data grid capable of rendering 100k rows smoothly.',
    category: 'Web App',
    tags: ['React', 'TypeScript', 'ClickHouse', 'WebSockets'],
    year: '2026',
    featured: true,
    metrics: '40k+ events/sec • 99.98% uptime',
    liveUrl: 'https://example.com/pulse',
    repoUrl: 'https://github.com',
  },
  {
    id: 'aura-ui',
    title: 'Aura Design System',
    summary: 'Accessible, themeable component library powering 14 internal and customer-facing web apps.',
    description:
      'Created a multi-brand design system with automated Figma-to-CSS token sync, WAI-ARIA compliant primitives, and visual regression testing.',
    category: 'Design System',
    tags: ['TypeScript', 'CSS Variables', 'Storybook', 'Playwright'],
    year: '2025',
    featured: true,
    metrics: '45+ components • 100% Lighthouse A11y',
    liveUrl: 'https://example.com/aura',
    repoUrl: 'https://github.com',
  },
  {
    id: 'forge-cli',
    title: 'Forge CLI',
    summary: 'Zero-config monorepo task runner and incremental build cache for TypeScript teams.',
    description:
      'Built a Rust-backed CLI with content-addressable local & remote caching, cutting average CI build times by 68% across 30+ microservices.',
    category: 'Developer Tool',
    tags: ['Rust', 'TypeScript', 'Node.js', 'GitHub Actions'],
    year: '2025',
    featured: true,
    metrics: '68% faster CI • 2.4k+ GitHub stars',
    repoUrl: 'https://github.com',
  },
  {
    id: 'synth-docs',
    title: 'SynthDocs AI',
    summary: 'Semantic code-to-docs assistant that keeps API references synchronized with pull requests.',
    description:
      'Implemented an AST-aware indexing pipeline and streaming Q&A interface that surfaces exact symbol citations and detects stale documentation.',
    category: 'AI / ML',
    tags: ['TypeScript', 'Python', 'Embeddings', 'AST'],
    year: '2024',
    featured: false,
    metrics: '3.2x faster onboarding',
    liveUrl: 'https://example.com/synthdocs',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Staff Frontend Engineer',
    company: 'Vanguard Cloud',
    period: '2024 — Present',
    location: 'San Francisco, CA',
    highlights: [
      'Led architecture of the unified cloud console serving 120k+ monthly active developers.',
      'Reduced bundle size by 42% through route-level code splitting and modular feature boundaries.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Senior Product Engineer',
    company: 'Linearity Labs',
    period: '2021 — 2024',
    location: 'Remote',
    highlights: [
      'Built the real-time collaborative canvas and optimistic sync engine.',
      'Established the company-wide design system and mentored a team of 6 engineers.',
    ],
  },
  {
    id: 'exp-3',
    role: 'Software Engineer',
    company: 'Northstar Systems',
    period: '2019 — 2021',
    location: 'Seattle, WA',
    highlights: [
      'Developed customer-facing analytics dashboards and REST/GraphQL APIs.',
      'Improved automated test coverage from 35% to 88% across core checkout flows.',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Frontend & UI',
    items: ['React', 'TypeScript', 'Next.js', 'Vite', 'CSS Architecture', 'Accessibility (WCAG)'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'REST APIs', 'Redis'],
  },
  {
    category: 'Tooling & Infra',
    items: ['GitHub Actions', 'Docker', 'Playwright', 'Vitest', 'OpenTelemetry', 'Terraform'],
  },
];
