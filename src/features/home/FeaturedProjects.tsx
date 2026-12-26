import { PROJECTS } from '../../data/portfolioData';
import { Link } from '../../router';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { ProjectCard } from '../projects/ProjectCard';
import './home.css';

export function FeaturedProjects() {
  const featured = PROJECTS.filter((project) => project.featured);

  return (
    <section className="home-section">
      <SectionHeader
        eyebrow="Selected Work"
        title="Featured Projects"
        subtitle="A snapshot of recent platforms, design systems, and developer tools."
      />

      <div className="featured-grid">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="featured-footer">
        <Link to="/projects">
          <Button variant="ghost">View all projects →</Button>
        </Link>
      </div>
    </section>
  );
}
