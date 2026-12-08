import { useState } from 'react';
import { ArrowRight, ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import {
  getPortfolioProjects,
  getServices,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { useDemoWork } from '../context/DemoWorkContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';
import { LiveDemosShowcase } from '../components/LiveDemosShowcase';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

type PortfolioFilter = 'All' | PortfolioCategory;

interface PortfolioPageProps {
  onOpenAddDemo: (project?: PortfolioProject) => void;
}

export function PortfolioPage({ onOpenAddDemo }: PortfolioPageProps) {
  const { language } = usePreferences();
  const { customDemos, deleteDemoWork } = useDemoWork();
  const projects = getPortfolioProjects(language);
  const services = getServices(language);
  const ui = getUiStrings(language);

  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const allProjects = [...customDemos, ...projects];

  const portfolioFilters: { id: PortfolioFilter; label: string }[] = [
    { id: 'All', label: ui.common.allWork },
    {
      id: 'Web & E-Commerce',
      label: language === 'hi' ? 'वेब व ई-कॉमर्स' : 'Web & E-Commerce',
    },
    {
      id: 'Brand & Content',
      label: language === 'hi' ? 'ब्रांड व कंटेंट' : 'Brand & Content',
    },
    {
      id: 'Video & Reels',
      label: language === 'hi' ? 'वीडियो व रील्स' : 'Video & Reels',
    },
    {
      id: 'WhatsApp & Google Business',
      label: language === 'hi' ? 'WhatsApp व GBP' : 'WhatsApp & GBP',
    },
    {
      id: 'Automation & ChatBot',
      label: language === 'hi' ? 'ऑटोमेशन व ChatBot' : 'Automation & ChatBot',
    },
  ];

  const visibleProjects =
    filter === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === filter);

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
                {language === 'hi' ? 'पोर्टफोलियो · प्रमाणित प्रोजेक्ट्स' : 'Portfolio · Case Studies'}
              </p>
              <h1
                className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {language === 'hi' ? 'ग्राहक कार्य और मापने योग्य परिणाम' : 'Client Work & Outcomes'}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] leading-relaxed">
                {language === 'hi'
                  ? 'हमारी सभी 8 सेवाओं के प्रोजेक्ट परिणाम देखें या अपना बनाया हुआ नया डेमो वर्क सीधे पोर्टफोलियो में जोड़ें।'
                  : 'Built across all 8 agency pillars—or add your own custom-built demo work below to showcase live links and screenshots to clients.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenAddDemo()}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              {language === 'hi' ? 'अपना डेमो वर्क जोड़ें' : 'Add My Demo Work'}
            </button>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-800 dark:bg-[#E5E5E5] rounded-control self-start"
          >
            {portfolioFilters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-accent text-on-accent font-semibold'
                      : 'text-neutral-300 dark:text-[#404040] hover:text-white dark:hover:text-[#0A0A0A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        {visibleProjects.map((project, index) => {
          const isSelectedFirstCard = !project.isCustomDemo && project.id === projects[0]?.id;
          return (
            <article
              key={project.id}
              className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 aspect-4/3 lg:aspect-auto overflow-hidden ${
                  isSelectedFirstCard
                    ? 'bg-[#F5F5F5]'
                    : 'bg-neutral-200 dark:bg-[#0A0A0A]'
                } ${index % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <ResilientImage
                  src={
                    isSelectedFirstCard
                      ? '/assets/aistudio/1796536098716_6eef48aa.png'
                      : project.image
                  }
                  alt={
                    isSelectedFirstCard
                      ? 'SHIVAY GROWTH STUDIO official emblem'
                      : project.imageAlt
                  }
                  fallbackTitle={project.title}
                  className={`w-full h-full ${
                    isSelectedFirstCard ? 'object-contain p-4' : 'object-cover'
                  }`}
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      {project.isCustomDemo && (
                        <>
                          <span className="font-semibold text-accent-ink">
                            {language === 'hi' ? 'मेरा डेमो वर्क' : 'Custom Demo'}
                          </span>
                          <span aria-hidden="true">·</span>
                        </>
                      )}
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.industry}</span>
                    </div>

                    {project.isCustomDemo && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenAddDemo(project)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-[#B8B8B8] hover:text-accent-ink cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          {language === 'hi' ? 'बदलें' : 'Edit'}
                        </button>
                        {confirmDeleteId === project.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              deleteDemoWork(project.id);
                              setConfirmDeleteId(null);
                            }}
                            className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                          >
                            {language === 'hi' ? 'हटाएं (Confirm)' : 'Confirm Delete'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(project.id)}
                            aria-label={language === 'hi' ? 'डेमो वर्क हटाएं' : 'Delete demo work'}
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-[#A3A3A3] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-1">
                    <p className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {language === 'hi' ? 'ग्राहक की मुख्य चुनौती व हल' : 'Problem Solved'}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8]">
                      {project.solution}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-baseline gap-6">
                    <div>
                      <p className="font-mono tabular-nums text-3xl font-bold text-accent-ink">
                        {project.metricValue}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        {project.metricLabel} · {project.timeframe}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'project', projectId: project.id })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {ui.common.openProjectPage}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.id === 'shivay-clinic-ai' && (
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'medical' })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0D47A1] px-3 py-1.5 rounded-control hover:bg-blue-900 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {language === 'hi' ? 'शिवय क्लिनिक AI ऐप खोलें' : 'Launch Clinic AI App'}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                    {project.id === 'shivay-gym-ai' && (
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'gym' })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#FF6D00] px-3 py-1.5 rounded-control hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {language === 'hi' ? 'शिवय जिम AI ऐप खोलें' : 'Launch Gym AI App'}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                    {project.id === 'devidass-bakery-saas' && (
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'bakery' })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#128c7e] px-3 py-1.5 rounded-control hover:bg-[#0d7266] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {language === 'hi' ? 'बेकरी SaaS ऐप खोलें' : 'Launch Bakery SaaS App'}
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {project.demoUrl && (
                      project.demoUrl.startsWith('#/') ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (project.demoUrl === '#/medical') navigateTo({ page: 'medical' });
                            else if (project.demoUrl === '#/gym') navigateTo({ page: 'gym' });
                            else if (project.demoUrl === '#/bakery') navigateTo({ page: 'bakery' });
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-accent px-3.5 py-1.5 rounded-control hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer shadow"
                        >
                          {language === 'hi' ? 'लाइव डेमो / ऐप खोलें' : 'Open Live Demo'}
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] hover:text-accent-ink underline underline-offset-4 whitespace-nowrap"
                        >
                          {language === 'hi' ? 'लाइव डेमो देखें' : 'Open Live Demo'}
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigateTo({
                        page: 'services',
                        serviceId: project.recommendedServiceId || services[0].id,
                      })
                    }
                    className="px-4 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {language === 'hi' ? 'संबंधित सेवा देखें' : 'Explore Related Service'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        <LiveDemosShowcase />
      </section>

      <PageKnowledgeBase pageKey="portfolio" />
    </div>
  );
}
