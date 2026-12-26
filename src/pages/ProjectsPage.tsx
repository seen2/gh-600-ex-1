import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectCard } from '../features/projects/ProjectCard';
import { ProjectFilter } from '../features/projects/ProjectFilter';
import { ProjectModal } from '../features/projects/ProjectModal';
import '../features/projects/projects.css';

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section>
      <SectionHeader
        eyebrow="Portfolio"
        title="Projects & Case Studies"
        subtitle="Filter by domain or open any project to inspect its architecture and outcomes."
      />

      <ProjectFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onInspect={setSelectedProject} />
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
