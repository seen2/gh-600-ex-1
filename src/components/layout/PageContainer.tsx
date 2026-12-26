import type { ReactNode } from 'react';
import './layout.css';

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <main className="page-main page-enter">
      <div className="container">{children}</div>
    </main>
  );
}
