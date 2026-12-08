import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  getPortfolioProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { useDemoWork } from '../context/DemoWorkContext';
import { buildHashUrl, navigateTo } from '../types/routes';
import { ResilientImage } from './ResilientImage';
import { LiveDemosShowcase } from './LiveDemosShowcase';

type PortfolioFilter = 'All' | PortfolioCategory;

interface PortfolioSectionProps {
  id?: string;
  onOpenAddDemo?: (project?: PortfolioProject) => void;
  showViewAllLink?: boolean;
  surface?: 'white' | 'subtle';
}

export function PortfolioSection({
  id = 'portfolio',
  onOpenAddDemo,
  showViewAllLink = true,
  surface = 'white',
}: PortfolioSectionProps) {
  const { language, designTemplate } = usePreferences();
  const { customDemos, deleteDemoWork } = useDemoWork();
  const ui = getUiStrings(language);

  const builtInProjects = getPortfolioProjects(language);
  const allProjects = [...customDemos, ...builtInProjects];

  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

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

  const filteredProjects =
    portfolioFilter === 'All'
      ? allProjects
      : allProjects.filter((project) => project.category === portfolioFilter);

  const sectionBgClass =
    surface === 'subtle'
      ? 'bg-neutral-50 dark:bg-[#0E0E0E]'
      : 'bg-white dark:bg-[#0A0A0A]';

  const headingId = `${id}-heading`;

  const renderCardActions = (project: PortfolioProject) => (
    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => navigateTo({ page: 'project', projectId: project.id })}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
      >
        {ui.common.openProjectPage}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] hover:text-accent-ink underline underline-offset-4 whitespace-nowrap"
        >
          {language === 'hi' ? 'लाइव डेमो' : 'Live Demo'}
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );

  const renderCustomDemoControls = (project: PortfolioProject) => {
    if (!project.isCustomDemo) return null;
    return (
      <div className="flex items-center gap-2.5 shrink-0">
        {onOpenAddDemo && (
          <button
            type="button"
            onClick={() => onOpenAddDemo(project)}
            aria-label={language === 'hi' ? 'डेमो वर्क बदलें' : 'Edit demo work'}
            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-[#B8B8B8] hover:text-accent-ink cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'बदलें' : 'Edit'}</span>
          </button>
        )}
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
            className="inline-flex items-center text-xs font-medium text-neutral-500 dark:text-[#A3A3A3] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  };

  const leadEditorialProject =
    designTemplate === 'editorial' && filteredProjects.length > 0 ? filteredProjects[0] : null;
  const remainingEditorialProjects =
    designTemplate === 'editorial' ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-16 lg:py-24 ${sectionBgClass} border-t border-neutral-200 dark:border-[#262626] transition-colors`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 pb-10 border-b border-neutral-200 dark:border-[#262626]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.portfolioEyebrow}
              </p>
              <h2
                id={headingId}
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                style={{ textWrap: 'balance' }}
              >
                {ui.common.portfolioHeading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => {
                  const target = document.getElementById('live-demos');
                  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-accent-ink bg-accent-tint border border-accent-line hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'Live Demos आज़माएं' : 'Try Live Demos'}
              </button>

              {showViewAllLink && (
                <a
                  href={buildHashUrl({ page: 'portfolio' })}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#3A3A3A] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0"
                >
                  {language === 'hi' ? 'पूरा पोर्टफोलियो देखें' : 'View Full Portfolio'}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              {onOpenAddDemo && (
                <button
                  type="button"
                  onClick={() => onOpenAddDemo()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  {language === 'hi' ? 'अपना डेमो वर्क जोड़ें' : 'Add My Demo Work'}
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio work by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] rounded-control self-start"
          >
            {portfolioFilters.map((filter) => {
              const active = portfolioFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setPortfolioFilter(filter.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-control transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-accent text-on-accent font-semibold'
                      : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {leadEditorialProject && (
          <article className="mt-10 bg-neutral-50 dark:bg-[#121621] border border-neutral-200 dark:border-[#2E3446] rounded-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-4/3 lg:aspect-auto overflow-hidden bg-neutral-200 dark:bg-[#0B0D12] border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-[#2E3446]">
              <ResilientImage
                src={leadEditorialProject.image}
                alt={leadEditorialProject.imageAlt}
                fallbackTitle={leadEditorialProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    {leadEditorialProject.isCustomDemo && (
                      <>
                        <span className="font-semibold text-accent-ink">
                          {language === 'hi' ? 'मेरा डेमो वर्क' : 'Custom Demo'}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{leadEditorialProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadEditorialProject.client}</span>
                  </div>
                  {renderCustomDemoControls(leadEditorialProject)}
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] leading-snug">
                  {leadEditorialProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {leadEditorialProject.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-[#2E3446] flex items-baseline justify-between gap-3">
                  <span className="font-mono tabular-nums text-3xl font-bold text-accent-ink">
                    {leadEditorialProject.metricValue}
                  </span>
                  <span className="text-xs text-neutral-500 dark:text-[#A3A3A3] text-right">
                    {leadEditorialProject.metricLabel} · {leadEditorialProject.timeframe}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-[#2E3446]">
                {renderCardActions(leadEditorialProject)}
              </div>
            </div>
          </article>
        )}

        <div
          className={
            designTemplate === 'swiss'
              ? 'mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-300 dark:bg-[#333338] border border-neutral-300 dark:border-[#333338]'
              : 'mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {remainingEditorialProjects.map((project) => (
            <article
              key={project.id}
              className={
                designTemplate === 'swiss'
                  ? 'bg-white dark:bg-[#0D0D10] overflow-hidden flex flex-col justify-between'
                  : 'bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden flex flex-col justify-between'
              }
            >
              <div>
                <div className="aspect-4/3 overflow-hidden bg-neutral-200 dark:bg-[#0A0A0A] border-b border-neutral-200 dark:border-[#2E2E2E]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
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
                    </div>
                    {renderCustomDemoControls(project)}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex items-baseline justify-between gap-3">
                    <span className="font-mono tabular-nums text-2xl font-bold text-accent-ink">
                      {project.metricValue}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-[#A3A3A3] text-right">
                      {project.metricLabel} · {project.timeframe}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">{renderCardActions(project)}</div>
            </article>
          ))}
        </div>

        <LiveDemosShowcase />
      </div>
    </section>
  );
}
