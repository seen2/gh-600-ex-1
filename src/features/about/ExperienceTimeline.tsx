import { EXPERIENCE } from '../../data/portfolioData';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/SectionHeader';
import './about.css';

export function ExperienceTimeline() {
  return (
    <section>
      <SectionHeader eyebrow="Career" title="Experience" />
      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <Card key={item.id}>
            <div className="timeline-item__header">
              <h3 className="timeline-item__role">{item.role}</h3>
              <span className="timeline-item__period">{item.period}</span>
            </div>
            <p className="timeline-item__company">
              {item.company} • {item.location}
            </p>
            <ul className="timeline-item__highlights">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
