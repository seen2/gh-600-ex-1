import './ui.css';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="ui-section-header">
      {eyebrow && <span className="ui-section-eyebrow">{eyebrow}</span>}
      <h2 className="ui-section-title">{title}</h2>
      {subtitle && <p className="ui-section-subtitle">{subtitle}</p>}
    </div>
  );
}
