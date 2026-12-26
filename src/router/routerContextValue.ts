import { createContext } from 'react';

export interface RouterContextValue {
  currentPath: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextValue | undefined>(undefined);
