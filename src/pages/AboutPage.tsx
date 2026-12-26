import { BioSection } from '../features/about/BioSection';
import { ExperienceTimeline } from '../features/about/ExperienceTimeline';
import { SkillsMatrix } from '../features/about/SkillsMatrix';

export function AboutPage() {
  return (
    <>
      <BioSection />
      <ExperienceTimeline />
      <SkillsMatrix />
    </>
  );
}
