import type { HTMLAttributes, ReactNode } from 'react';
import './ui.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  children: ReactNode;
}

export function Card({ interactive = false, className = '', children, ...rest }: CardProps) {
  const interactiveClass = interactive ? 'ui-card--interactive' : '';
  return (
    <div className={`ui-card ${interactiveClass} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
