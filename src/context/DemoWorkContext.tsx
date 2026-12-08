import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { PortfolioCategory, PortfolioProject } from '../data/agencyData';

const STORAGE_KEY = 'shivay-custom-demo-work-v1';

export interface DemoWorkInput {
  title: string;
  category: PortfolioCategory;
  client: string;
  industry: string;
  summary: string;
  solution: string;
  challenge: string;
  metricValue: string;
  metricLabel: string;
  timeframe: string;
  image: string;
  demoUrl: string;
  demoHtml?: string;
  deliverables: string[];
}

interface DemoWorkContextValue {
  customDemos: PortfolioProject[];
  addDemoWork: (input: DemoWorkInput) => PortfolioProject;
  updateDemoWork: (id: string, input: DemoWorkInput) => void;
  deleteDemoWork: (id: string) => void;
}

const DemoWorkContext = createContext<DemoWorkContextValue | null>(null);

const CATEGORY_TO_SERVICE: Record<PortfolioCategory, string> = {
  'Web & E-Commerce': 'web-agency-services',
  'Brand & Content': 'content-creation',
  'Video & Reels': 'social-media-management',
  'WhatsApp & Google Business': 'whatsapp-business-setup',
  'Automation & ChatBot': 'automation-workflows',
};

export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function readStoredDemos(): PortfolioProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PortfolioProject =>
        Boolean(item && typeof item.id === 'string' && typeof item.title === 'string')
    );
  } catch {
    return [];
  }
}

export function DemoWorkProvider({ children }: { children: ReactNode }) {
  const [customDemos, setCustomDemos] = useState<PortfolioProject[]>(() => readStoredDemos());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customDemos));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customDemos]);

  const addDemoWork = (input: DemoWorkInput): PortfolioProject => {
    const cleanUrl = sanitizeExternalUrl(input.demoUrl);
    const created: PortfolioProject = {
      id: `demo-${Date.now().toString(36)}`,
      category: input.category,
      client: input.client.trim() || 'Demo Client',
      industry: input.industry.trim() || 'Digital Demo',
      title: input.title.trim(),
      metricValue: input.metricValue.trim() || 'Live Demo',
      metricLabel: input.metricLabel.trim() || 'Custom Showcase',
      timeframe: input.timeframe.trim() || '2026',
      image: input.image.trim() || '/assets/aistudio/portfolio_ecommerce_web_1796369321575_ec86ce9f.jpg',
      imageAlt: `${input.title.trim()} demo work preview`,
      summary: input.summary.trim(),
      challenge:
        input.challenge.trim() ||
        'Built as an interactive demo showcase tailored for client review and lead conversion.',
      solution:
        input.solution.trim() ||
        'Designed and implemented with mobile-first responsiveness and clear call-to-action flows.',
      deliverables:
        input.deliverables.length > 0
          ? input.deliverables
          : ['Mobile-First UI', 'Live Demo Link', 'Lead Capture Ready'],
      recommendedServiceId: CATEGORY_TO_SERVICE[input.category],
      demoUrl: cleanUrl || undefined,
      demoHtml: input.demoHtml?.trim() || undefined,
      isCustomDemo: true,
    };

    setCustomDemos((prev) => [created, ...prev]);
    return created;
  };

  const updateDemoWork = (id: string, input: DemoWorkInput) => {
    const cleanUrl = sanitizeExternalUrl(input.demoUrl);
    setCustomDemos((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              category: input.category,
              client: input.client.trim() || 'Demo Client',
              industry: input.industry.trim() || 'Digital Demo',
              title: input.title.trim(),
              metricValue: input.metricValue.trim() || 'Live Demo',
              metricLabel: input.metricLabel.trim() || 'Custom Showcase',
              timeframe: input.timeframe.trim() || '2026',
              image:
                input.image.trim() ||
                '/assets/aistudio/portfolio_ecommerce_web_1796369321575_ec86ce9f.jpg',
              imageAlt: `${input.title.trim()} demo work preview`,
              summary: input.summary.trim(),
              challenge:
                input.challenge.trim() ||
                'Built as an interactive demo showcase tailored for client review and lead conversion.',
              solution:
                input.solution.trim() ||
                'Designed and implemented with mobile-first responsiveness and clear call-to-action flows.',
              deliverables:
                input.deliverables.length > 0
                  ? input.deliverables
                  : ['Mobile-First UI', 'Live Demo Link', 'Lead Capture Ready'],
              recommendedServiceId: CATEGORY_TO_SERVICE[input.category],
              demoUrl: cleanUrl || undefined,
              demoHtml: input.demoHtml?.trim() || undefined,
              isCustomDemo: true,
            }
          : item
      )
    );
  };

  const deleteDemoWork = (id: string) => {
    setCustomDemos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <DemoWorkContext.Provider value={{ customDemos, addDemoWork, updateDemoWork, deleteDemoWork }}>
      {children}
    </DemoWorkContext.Provider>
  );
}

export function useDemoWork() {
  const ctx = useContext(DemoWorkContext);
  if (!ctx) {
    throw new Error('useDemoWork must be used inside DemoWorkProvider');
  }
  return ctx;
}
