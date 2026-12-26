import { SKILLS } from '../../data/portfolioData';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/SectionHeader';
import './about.css';

export function SkillsMatrix() {
  return (
    <section>
      <SectionHeader eyebrow="Toolbox" title="Skills & Technologies" />
      <div className="skills-grid">
        {SKILLS.map((group) => (
          <Card key={group.category}>
            <h3 className="skills-group__title">{group.category}</h3>
            <div className="skills-group__list">
              {group.items.map((skill) => (
                <Badge key={skill} variant="neutral">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
