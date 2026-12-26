import { CapabilitiesSection } from '../features/home/CapabilitiesSection';
import { FeaturedProjects } from '../features/home/FeaturedProjects';
import { HeroSection } from '../features/home/HeroSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <FeaturedProjects />
    </>
  );
}
