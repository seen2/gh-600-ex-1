import { PROFILE } from '../../data/portfolioData';
import { Link } from '../../router';
import { Button } from '../../components/ui/Button';
import './home.css';

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__status">
        <span className="hero__status-dot" aria-hidden="true" />
        <span>{PROFILE.availability}</span>
      </div>

      <h1 className="hero__title">
        Building <span className="gradient-text">fast, modular</span> web products &amp; design systems.
      </h1>

      <p className="hero__tagline">
        I&apos;m {PROFILE.name}, a {PROFILE.role} based in {PROFILE.location}. {PROFILE.tagline}
      </p>

      <div className="hero__cta">
        <Link to="/projects">
          <Button variant="primary">Explore Projects</Button>
        </Link>
        <Link to="/contact">
          <Button variant="secondary">Get in Touch</Button>
        </Link>
      </div>
    </section>
  );
}
