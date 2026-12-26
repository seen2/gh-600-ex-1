export type PageRoute = '/' | '/projects' | '/about' | '/contact';

export interface NavItem {
  label: string;
  path: PageRoute;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: 'Web App' | 'Design System' | 'Developer Tool' | 'AI / ML';
  tags: string[];
  year: string;
  featured: boolean;
  metrics?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  icon: string;
}
