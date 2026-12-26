import { PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import './about.css';

export function BioSection() {
  return (
    <section className="about-bio">
      <SectionHeader
        eyebrow="About Me"
        title={`Hi, I'm ${PROFILE.name}`}
        subtitle={`${PROFILE.role} • ${PROFILE.location}`}
      />
      <p>
        Over the past 7+ years, I&apos;ve partnered with product and engineering teams to ship high-throughput web
        platforms, cohesive design systems, and developer-first tooling.
      </p>
      <p>
        I care deeply about modular architecture, crisp typography, accessible interactions, and keeping complexity out
        of the critical path.
      </p>
    </section>
  );
}
