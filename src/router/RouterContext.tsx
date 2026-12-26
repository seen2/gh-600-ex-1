import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { RouterContext } from './routerContextValue';

export function RouterProvider({ children }: { children: ReactNode }) {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (to === currentPath) return;
      window.history.pushState({}, '', to);
      setCurrentPath(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath],
  );

  return <RouterContext.Provider value={{ currentPath, navigate }}>{children}</RouterContext.Provider>;
}
