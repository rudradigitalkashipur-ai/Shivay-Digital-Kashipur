import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ClipboardCheck, Headset, MessageCircle } from 'lucide-react';
import {
  AGENCY_ASSETS,
  AGENCY_CONTACT,
  buildWhatsAppUrl,
  getInsights,
  getKeyMetrics,
  getPortfolioProjects,
  getServices,
  type PortfolioCategory,
  getTestimonials,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { buildHashUrl, navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { StudioAuditLocationSection } from '../components/StudioAuditLocationSection';
import { ConsultationSection } from '../components/ConsultationSection';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

type PortfolioFilter = 'All' | PortfolioCategory;

interface HomePageProps {
  onOpenFreeAudit: () => void;
  onOpenLiveAdvisor: () => void;
}

export function HomePage({ onOpenFreeAudit, onOpenLiveAdvisor }: HomePageProps) {
  const { language, designTemplate } = usePreferences();
  const ui = getUiStrings(language);
  const services = getServices(language);
  const metrics = getKeyMetrics(language);
  const projects = getPortfolioProjects(language);
  const testimonials = getTestimonials(language);
  const insights = getInsights(language);

  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');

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

  const filteredPortfolio =
    portfolioFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === portfolioFilter);

  const leadInsight = insights[0];
  const secondaryInsights = insights.slice(1, 3);

  const heroBrandLockup = (
    <div className="flex items-center gap-3.5">
      <div className="w-12 h-12 rounded-control overflow-hidden border border-neutral-200 dark:border-[#333333] bg-[#F5F5F5] shrink-0">
        <ResilientImage
          src={AGENCY_ASSETS.growthLogo}
          alt="SHIVAY GROWTH STUDIO official emblem"
          fallbackTitle="SHIVAY"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] truncate">
          {ui.hero.crestTitle}
        </p>
        <p className="text-xs text-neutral-600 dark:text-[#A3A3A3] truncate">
          {AGENCY_CONTACT.fullName} · {AGENCY_CONTACT.regionalOrigin}
        </p>
      </div>
    </div>
  );

  const heroActions = (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenFreeAudit}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
          {ui.hero.freeAuditBtn}
        </button>

        <button
          type="button"
          onClick={() => navigateTo({ page: 'contact' })}
          className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] bg-neutral-100 dark:bg-[#161616] border border-neutral-300 dark:border-[#3A3A3A] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {ui.hero.contactUsBtn}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <a
          href={buildWhatsAppUrl(ui.common.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-accent-ink bg-accent-tint border border-accent-line hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {ui.hero.whatsappBtn}
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
        <button
          type="button"
          onClick={onOpenLiveAdvisor}
          className="inline-flex items-center gap-1.5 font-semibold text-accent-ink hover:underline underline-offset-4 decoration-accent whitespace-nowrap cursor-pointer"
        >
          <Headset className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{ui.liveAdvisor.triggerLabel}</span>
        </button>
        <a
          href={buildHashUrl({ page: 'services' })}
          className="font-medium text-neutral-700 dark:text-[#D4D4D4] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:underline underline-offset-4 decoration-accent whitespace-nowrap"
        >
          {ui.hero.exploreServicesBtn} →
        </a>
        <a
          href={buildHashUrl({ page: 'portfolio' })}
          className="font-medium text-neutral-700 dark:text-[#D4D4D4] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:underline underline-offset-4 decoration-accent whitespace-nowrap"
        >
          {ui.hero.viewPortfolioBtn}
        </a>
        <a
          href={buildHashUrl({ page: 'gallery' })}
          className="font-medium text-neutral-700 dark:text-[#D4D4D4] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:underline underline-offset-4 decoration-accent whitespace-nowrap"
        >
          {ui.hero.viewGalleryBtn}
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Proposition / Multi-Template Hero Section */}
      <section className="bg-white dark:bg-[#0A0A0A] border-b border-neutral-200 dark:border-[#262626] transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          {designTemplate === 'editorial' ? (
            /* Editorial Broadsheet Hero Layout */
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-neutral-200 dark:border-[#262626]">
                <div className="lg:col-span-7 space-y-5">
                  {heroBrandLockup}
                  <h1
                    className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                    style={{ textWrap: 'balance' }}
                  >
                    {ui.hero.headline}
                  </h1>
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <p className="text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed">
                    {ui.hero.subheadline}
                  </p>
                  {heroActions}
                </div>
              </div>

              <div className="aspect-video lg:aspect-[21/9] overflow-hidden rounded-card border border-neutral-200 dark:border-[#2E2E2E] bg-neutral-100 dark:bg-[#131720]">
                <ResilientImage
                  src={AGENCY_ASSETS.heroStudio}
                  alt="Shivay Digital Agency strategists collaborating on campaign architecture and Q3 social growth plans inside the studio"
                  fallbackTitle="Shivay Digital Agency Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : designTemplate === 'swiss' ? (
            /* Swiss Architectural Grid Hero Layout */
            <div className="border border-neutral-300 dark:border-[#333338] bg-white dark:bg-[#0B0B0E]">
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-300 dark:divide-[#333338] items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    {heroBrandLockup}
                    <h1
                      className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.02] tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                      style={{ textWrap: 'balance' }}
                    >
                      {ui.hero.headline}
                    </h1>
                    <p className="text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[54ch]">
                      {ui.hero.subheadline}
                    </p>
                  </div>
                  {heroActions}
                </div>

                <div className="lg:col-span-5 min-h-[260px] lg:min-h-[420px] bg-neutral-100 dark:bg-[#141418]">
                  <ResilientImage
                    src={AGENCY_ASSETS.heroStudio}
                    alt="Shivay Digital Agency strategists collaborating on campaign architecture and Q3 social growth plans inside the studio"
                    fallbackTitle="Shivay Digital Agency Studio"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Growth Studio Default Split Hero Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  {heroBrandLockup}

                  <h1
                    className="mt-5 font-display text-[clamp(2.25rem,4.4vw,3.85rem)] font-bold leading-[1.04] tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                    style={{ textWrap: 'balance' }}
                  >
                    {ui.hero.headline}
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-neutral-700 dark:text-[#B8B8B8] leading-relaxed max-w-[56ch]">
                    {ui.hero.subheadline}
                  </p>
                </div>

                <div className="mt-8">{heroActions}</div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[260px] lg:min-h-[390px] overflow-hidden rounded-card border border-neutral-200 dark:border-[#2E2E2E] bg-neutral-100 dark:bg-[#161616]">
                  <ResilientImage
                    src={AGENCY_ASSETS.heroStudio}
                    alt="Shivay Digital Agency strategists collaborating on campaign architecture and Q3 social growth plans inside the studio"
                    fallbackTitle="Shivay Digital Agency Studio"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 4-Column Quantitative Proof Strip */}
          <div
            className={
              designTemplate === 'swiss'
                ? 'grid grid-cols-2 lg:grid-cols-4 border-x border-b border-neutral-300 dark:border-[#333338] divide-y lg:divide-y-0 divide-x divide-neutral-300 dark:divide-[#333338]'
                : 'mt-12 pt-8 border-t border-neutral-200 dark:border-[#262626] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8'
            }
          >
            {metrics.map((item) => (
              <div
                key={item.label}
                className={designTemplate === 'swiss' ? 'p-5 sm:p-6 space-y-1' : 'space-y-1'}
              >
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight text-accent-ink">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                  {item.label}
                </p>
                <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Strategic Growth Solutions (All 8 Services Overview) */}
      <section className="bg-neutral-50 dark:bg-[#0A0A0A] transition-colors">
        <div
          className={
            designTemplate === 'editorial'
              ? 'bg-white dark:bg-[#0B0D12] text-[#0A0A0A] dark:text-[#F5F5F5] border-b border-neutral-200 dark:border-[#262626]'
              : 'bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]'
          }
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p
                className={
                  designTemplate === 'editorial'
                    ? 'text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]'
                    : 'text-xs font-medium text-neutral-300 dark:text-[#525252]'
                }
              >
                {ui.common.servicesEyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {ui.common.servicesHeading}
              </h2>
            </div>
            <a
              href={buildHashUrl({ page: 'services' })}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4 whitespace-nowrap shrink-0 ${
                designTemplate === 'editorial'
                  ? 'text-accent-ink'
                  : 'text-white dark:text-[#0A0A0A]'
              }`}
            >
              {ui.common.exploreAllServices}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div
            className={
              designTemplate === 'swiss'
                ? 'grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-300 dark:bg-[#333338] border border-neutral-300 dark:border-[#333338]'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6'
            }
          >
            {services.map((service) => {
              const isFeatured = Boolean(service.featured) && designTemplate === 'growth';
              return (
                <article
                  key={service.id}
                  className={
                    designTemplate === 'swiss'
                      ? 'bg-white dark:bg-[#0D0D10] p-6 sm:p-8 flex flex-col justify-between'
                      : `bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#383838] rounded-card p-6 sm:p-8 flex flex-col justify-between ${
                          isFeatured
                            ? 'md:col-span-2 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-10'
                            : 'lg:col-span-6'
                        }`
                  }
                >
                  <div className={isFeatured ? 'lg:col-span-6' : ''}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>{service.tagline}</span>
                      <span className="font-mono text-accent-ink font-semibold">
                        {service.pillar}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {service.index}. {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div
                    className={`flex flex-col justify-between ${
                      isFeatured
                        ? 'lg:col-span-6 mt-6 lg:mt-0 lg:pl-8 lg:border-l border-neutral-200 dark:border-[#2E2E2E]'
                        : 'mt-6 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E]'
                    }`}
                  >
                    <ul className="space-y-2">
                      {service.deliverables.map((point) => (
                        <li
                          key={point}
                          className="text-sm text-neutral-700 dark:text-[#D4D4D4] flex items-baseline gap-2.5"
                        >
                          <span
                            className="font-mono text-xs text-accent-ink shrink-0"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'services', serviceId: service.id })}
                        className="text-xs font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        {ui.common.viewServiceScope}
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo({ page: 'contact', serviceId: service.id })}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {ui.common.requestProposal}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Portfolio */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#262626] transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 pb-10 border-b border-neutral-200 dark:border-[#262626]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.portfolioEyebrow}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                style={{ textWrap: 'balance' }}
              >
                {ui.common.portfolioHeading}
              </h2>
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((project) => (
              <article
                key={project.id}
                className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden flex flex-col justify-between"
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
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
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

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'project', projectId: project.id })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    {ui.common.openProjectPage}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Client Testimonials Slider Section */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="py-16 lg:py-24 bg-neutral-50 dark:bg-[#0E0E0E] border-t border-neutral-200 dark:border-[#262626] transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-200 dark:border-[#262626]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.testimonialsEyebrow}
              </p>
              <h2
                id="testimonials-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
                style={{ textWrap: 'balance' }}
              >
                {ui.common.testimonialsHeading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {ui.common.testimonialsSubheading}
              </p>
            </div>

            <a
              href={buildHashUrl({ page: 'portfolio' })}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {ui.hero.viewPortfolioBtn}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10">
            <TestimonialsSlider
              testimonials={testimonials}
              labels={{
                prev: ui.common.testimonialPrev,
                next: ui.common.testimonialNext,
                pause: ui.common.testimonialPause,
                play: ui.common.testimonialPlay,
                slideOf: ui.common.testimonialSlideOf,
                openCaseStudy: ui.common.openProjectPage,
              }}
            />
          </div>
        </div>
      </section>

      {/* 5. Agency Knowledge Base Preview */}
      <section className="py-16 lg:py-24 bg-neutral-100 dark:bg-[#161616] border-t border-neutral-200 dark:border-[#262626] transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.insightsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                {ui.common.insightsHeading}
              </h2>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'about' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#454545] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.nav.about}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'blog' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.common.viewAllInsights}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-7 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden flex flex-col">
              <div className="aspect-video overflow-hidden bg-neutral-100 dark:bg-[#161616] border-b border-neutral-200 dark:border-[#2E2E2E]">
                <ResilientImage
                  src={leadInsight.coverImage || AGENCY_ASSETS.teamStrategy}
                  alt={leadInsight.coverAlt || leadInsight.title}
                  fallbackTitle={leadInsight.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    <span>{leadInsight.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadInsight.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadInsight.publishedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-accent-ink">
                      {leadInsight.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {leadInsight.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {leadInsight.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-[#262626]">
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: leadInsight.id })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    {ui.common.readFullBrief}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryInsights.map((article) => (
                <article
                  key={article.id}
                  className="flex-1 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] rounded-card p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>{article.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.author}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-accent-ink">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-neutral-200 dark:border-[#262626] flex items-center justify-between">
                    <span className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      {article.publishedLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo({ page: 'post', articleId: article.id })}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {ui.common.readArticle}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Home Page Knowledge Base Overview */}
      <PageKnowledgeBase pageKey="home" />

      {/* 7. Free Growth Audit & Kashipur Studio Desk */}
      <StudioAuditLocationSection
        onOpenFreeAudit={onOpenFreeAudit}
        onOpenLiveAdvisor={onOpenLiveAdvisor}
      />

      {/* 8. Scale Your Growth */}
      <ConsultationSection id="home-contact" />
    </>
  );
}
