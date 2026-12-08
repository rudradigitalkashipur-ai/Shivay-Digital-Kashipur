import { useEffect, useState } from 'react';
import { Headset } from 'lucide-react';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { DemoWorkProvider } from './context/DemoWorkContext';
import type { PortfolioProject } from './data/agencyData';
import { getUiStrings } from './data/uiStrings';
import { parseHashRoute, type AppRoute } from './types/routes';
import { Header } from './components/Header';
import { PreferencesBar } from './components/PreferencesBar';
import { Footer } from './components/Footer';
import { FreeAuditModal } from './components/FreeAuditModal';
import { LiveAdvisorModal } from './components/LiveAdvisorModal';
import { AddDemoWorkModal } from './components/AddDemoWorkModal';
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
import { DevidassBakeryPage } from './pages/DevidassBakeryPage';
import { MedicalAIPage } from './pages/MedicalAIPage';
import { GymAIPage } from './pages/GymAIPage';

function AppShell() {
  const { language } = usePreferences();
  const ui = getUiStrings(language);
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [freeAuditOpen, setFreeAuditOpen] = useState(false);
  const [liveAdvisorOpen, setLiveAdvisorOpen] = useState(false);
  const [addDemoOpen, setAddDemoOpen] = useState(false);
  const [editingDemo, setEditingDemo] = useState<PortfolioProject | null>(null);

  const openAddDemo = (project?: PortfolioProject) => {
    setEditingDemo(project || null);
    setAddDemoOpen(true);
  };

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
        return (
          <HomePage
            onOpenFreeAudit={() => setFreeAuditOpen(true)}
            onOpenLiveAdvisor={() => setLiveAdvisorOpen(true)}
            onOpenAddDemo={openAddDemo}
          />
        );
      case 'services':
        return (
          <ServicesPage
            initialServiceId={route.serviceId}
            onOpenFreeAudit={() => setFreeAuditOpen(true)}
            onOpenAddDemo={openAddDemo}
          />
        );
      case 'portfolio':
        return <PortfolioPage onOpenAddDemo={openAddDemo} />;
      case 'project':
        return <ProjectDetailPage projectId={route.projectId} />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage onOpenAddDemo={openAddDemo} />;
      case 'blog':
        return <BlogPage />;
      case 'post':
        return <ArticleDetailPage articleId={route.articleId} />;
      case 'contact':
        return (
          <ContactPage
            initialServiceId={route.serviceId}
            onOpenFreeAudit={() => setFreeAuditOpen(true)}
            onOpenLiveAdvisor={() => setLiveAdvisorOpen(true)}
          />
        );
      case 'legal':
        return <LegalPage docId={route.docId} />;
      case 'bakery':
        return <DevidassBakeryPage />;
      case 'medical':
        return <MedicalAIPage />;
      case 'gym':
        return <GymAIPage />;
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--tpl-canvas)] text-[var(--tpl-ink)] flex flex-col transition-colors"
    >
      <Header currentRoute={route} />
      <PreferencesBar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <button
        type="button"
        onClick={() => setLiveAdvisorOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 h-11 px-4 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control shadow-lg border border-black/15 dark:border-white/15 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Headset className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{ui.liveAdvisor.triggerLabel}</span>
      </button>
      <FreeAuditModal open={freeAuditOpen} onClose={() => setFreeAuditOpen(false)} />
      <LiveAdvisorModal open={liveAdvisorOpen} onClose={() => setLiveAdvisorOpen(false)} />
      <AddDemoWorkModal
        open={addDemoOpen}
        editingProject={editingDemo}
        onClose={() => {
          setAddDemoOpen(false);
          setEditingDemo(null);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <DemoWorkProvider>
        <AppShell />
      </DemoWorkProvider>
    </PreferencesProvider>
  );
}
