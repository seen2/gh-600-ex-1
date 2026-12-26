import { PROFILE } from '../../data/portfolioData';
import { Card } from '../../components/ui/Card';
import './contact.css';

export function ContactInfo() {
  return (
    <Card className="contact-info">
      <div className="contact-info__item">
        <span className="contact-info__label">Email</span>
        <span className="contact-info__value">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </span>
      </div>

      <div className="contact-info__item">
        <span className="contact-info__label">Location</span>
        <span className="contact-info__value">{PROFILE.location}</span>
      </div>

      <div className="contact-info__item">
        <span className="contact-info__label">Social</span>
        <span className="contact-info__value" style={{ display: 'flex', gap: '1rem' }}>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={PROFILE.x} target="_blank" rel="noreferrer">
            X ↗
          </a>
        </span>
      </div>
    </Card>
  );
}
