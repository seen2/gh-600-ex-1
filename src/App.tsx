import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { PageContainer } from './components/layout/PageContainer';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { RouterProvider, useRouter } from './router';

function AppRoutes() {
  const { currentPath } = useRouter();

  switch (currentPath) {
    case '/':
      return <HomePage />;
    case '/projects':
      return <ProjectsPage />;
    case '/about':
      return <AboutPage />;
    case '/contact':
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <RouterProvider>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <PageContainer>
        <AppRoutes />
      </PageContainer>
      <Footer />
    </RouterProvider>
  );
}

export default App;
