import { useEffect, useState } from 'react';
import { PreferencesProvider } from './context/PreferencesContext';
import { parseHashRoute, type AppRoute } from './types/routes';
import { Header } from './components/Header';
import { PreferencesBar } from './components/PreferencesBar';
import { Footer } from './components/Footer';
import { FreeAuditModal } from './components/FreeAuditModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function AppShell() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [freeAuditOpen, setFreeAuditOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onOpenFreeAudit={() => setFreeAuditOpen(true)} />;
      case 'services':
        return (
          <ServicesPage
            initialServiceId={route.serviceId}
            onOpenFreeAudit={() => setFreeAuditOpen(true)}
          />
        );
      case 'portfolio':
        return <PortfolioPage />;
      case 'project':
        return <ProjectDetailPage projectId={route.projectId} />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'blog':
        return <BlogPage />;
      case 'post':
        return <ArticleDetailPage articleId={route.articleId} />;
      case 'contact':
        return (
          <ContactPage
            initialServiceId={route.serviceId}
            onOpenFreeAudit={() => setFreeAuditOpen(true)}
          />
        );
      case 'legal':
        return <LegalPage docId={route.docId} />;
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F5F5F5] flex flex-col transition-colors"
    >
      <Header currentRoute={route} />
      <PreferencesBar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <FreeAuditModal open={freeAuditOpen} onClose={() => setFreeAuditOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <AppShell />
    </PreferencesProvider>
  );
}
