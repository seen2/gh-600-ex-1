import { CAPABILITIES } from '../../data/portfolioData';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/SectionHeader';
import './home.css';

export function CapabilitiesSection() {
  return (
    <section className="home-section">
      <SectionHeader
        eyebrow="What I Do"
        title="Core Capabilities"
        subtitle="Focused on clean architecture, resilient user interfaces, and developer ergonomics."
      />

      <div className="capabilities-grid">
        {CAPABILITIES.map((item) => (
          <Card key={item.id} interactive>
            <h3 className="capability-card__title">{item.title}</h3>
            <p className="capability-card__desc">{item.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
