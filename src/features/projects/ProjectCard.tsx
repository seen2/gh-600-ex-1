import type { Project } from '../../types/portfolio';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import './projects.css';

interface ProjectCardProps {
  project: Project;
  onInspect?: (project: Project) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <Card interactive className="project-card">
      <div>
        <div className="project-card__meta">
          <Badge>{project.category}</Badge>
          <span className="project-card__year">{project.year}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>

        {project.metrics && <p className="project-card__metrics">{project.metrics}</p>}
      </div>

      <div>
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="project-card__actions" style={{ marginTop: '1rem' }}>
          <div className="project-card__links">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                Live Demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            )}
          </div>

          {onInspect && (
            <Button variant="ghost" onClick={() => onInspect(project)}>
              Details
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
