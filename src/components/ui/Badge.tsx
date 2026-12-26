import type { ReactNode } from 'react';
import './ui.css';

interface BadgeProps {
  children: ReactNode;
  variant?: 'accent' | 'neutral';
  className?: string;
}

export function Badge({ children, variant = 'accent', className = '' }: BadgeProps) {
  const variantClass = variant === 'neutral' ? 'ui-badge--neutral' : '';
  return <span className={`ui-badge ${variantClass} ${className}`.trim()}>{children}</span>;
}
