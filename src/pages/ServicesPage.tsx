import { useEffect, useState } from 'react';
import { ArrowRight, ClipboardCheck, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getPortfolioProjects,
  getServices,
  type AgencyService,
  type PortfolioProject,
  type ServicePillarCategory,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { PortfolioSection } from '../components/PortfolioSection';
import { ConsultationSection } from '../components/ConsultationSection';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

interface ServicesPageProps {
  initialServiceId?: string;
  onOpenFreeAudit: () => void;
  onOpenAddDemo?: (project?: PortfolioProject) => void;
}

export function ServicesPage({ initialServiceId, onOpenFreeAudit, onOpenAddDemo }: ServicesPageProps) {
  const { language } = usePreferences();
  const services = getServices(language);
  const projects = getPortfolioProjects(language);
  const ui = getUiStrings(language);

  const [pillarFilter, setPillarFilter] = useState<ServicePillarCategory>('All');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId && services.some((s) => s.id === initialServiceId)
      ? initialServiceId
      : services[0].id
  );

  useEffect(() => {
    if (initialServiceId && services.some((s) => s.id === initialServiceId)) {
      setSelectedServiceId(initialServiceId);
      setPillarFilter('All');
    }
  }, [initialServiceId, services]);

  const pillarTabs: { id: ServicePillarCategory; label: string }[] = [
    { id: 'All', label: language === 'hi' ? 'सभी 8 सेवाएं' : 'All 8 Services' },
    { id: 'Social & Content', label: language === 'hi' ? 'सोशल व कंटेंट' : 'Social & Content' },
    { id: 'WhatsApp & Google', label: language === 'hi' ? 'WhatsApp व Google' : 'WhatsApp & Google' },
    { id: 'Web & SEO', label: language === 'hi' ? 'वेब व SEO' : 'Web & SEO' },
    { id: 'Automation & ChatBot', label: language === 'hi' ? 'ऑटोमेशन व ChatBot' : 'Automation & ChatBot' },
  ];

  const visibleServices =
    pillarFilter === 'All'
      ? services
      : services.filter((service) => service.pillar === pillarFilter);

  const activeService: AgencyService =
    services.find((s) => s.id === selectedServiceId) || visibleServices[0] || services[0];

  const relatedProject =
    projects.find((p) => p.id === activeService.relatedProjectId) || projects[0];

  const deliveryProcess =
    language === 'hi'
      ? [
          {
            step: '01',
            title: 'निःशुल्क डायग्नोस्टिक ऑडिट',
            detail:
              'वेबसाइट स्पीड, Google बिज़नेस प्रोफाइल, सोशल मीडिया रील्स और WhatsApp ग्राहक पूछताछ में मौजूद कमियों का पूरा विश्लेषण।',
          },
          {
            step: '02',
            title: 'सिस्टम आर्किटेक्चर और कंटेंट रोडमैप',
            detail:
              'लोगो/कंटेंट क्रिएशन, ऑन-पेज SEO, WhatsApp कैटलॉग या ChatBot ऑटोमेशन के लिए स्पष्ट चरणबद्ध योजना तैयार करना।',
          },
          {
            step: '03',
            title: 'लाइव लॉन्च और मापने योग्य रिपोर्ट्स',
            detail:
              'सभी पेजेस और चैनलों को आपस में जोड़कर मासिक रिपोर्टिंग के साथ लगातार ग्राहक लीड्स और प्रस्ताव बढ़ाना।',
          },
        ]
      : [
          {
            step: '01',
            title: 'Diagnostic Growth Audit',
            detail:
              'Review your current website speed, Google Business listing, social funnels, and manual WhatsApp inquiry bottlenecks.',
          },
          {
            step: '02',
            title: 'Architecture & Content Blueprint',
            detail:
              'Deliver a prioritized implementation roadmap spanning brand design, On-Page SEO, web apps, or ChatBot routing.',
          },
          {
            step: '03',
            title: 'Execution & Lead Attribution',
            detail:
              'Launch across all channels with monthly reporting tied directly to client proposals and weekly hours saved.',
          },
        ];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      {/* Header Band */}
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
              {language === 'hi'
                ? 'सेवाएं · सभी 8 एजेंसी समाधान'
                : 'Services · All 8 Agency Pillars'}
            </p>
            <h1
              className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {ui.common.servicesHeading}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] leading-relaxed">
              {language === 'hi'
                ? 'सोशल मीडिया, कंटेंट क्रिएशन, WhatsApp Business, Google बिज़नेस अकाउंट, वेब एजेंसी, SEO बेसिक, ऑटोमेशन और पर्सनल ChatBot—एक ही स्थान पर।'
                : 'Complete digital systems spanning Social Media, Content Creation, WhatsApp Business, Google Business Account, Web Agency Engineering, On-Page SEO, Automation, and Personal ChatBots.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={onOpenFreeAudit}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              {ui.hero.freeAuditBtn}
            </button>

            <button
              type="button"
              onClick={() => navigateTo({ page: 'contact', serviceId: activeService.id })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F5F5] bg-neutral-800 dark:bg-[#0A0A0A] hover:bg-neutral-700 dark:hover:bg-[#262626] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.common.requestConsultation}
              <ArrowRight className="w-4 h-4 text-white dark:text-accent-ink" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs + 8 Services Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter services by pillar"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] rounded-control self-start"
          >
            {pillarTabs.map((tab) => {
              const active = pillarFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPillarFilter(tab.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-accent text-on-accent font-semibold'
                      : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={buildWhatsAppUrl(
              language === 'hi'
                ? `नमस्ते Shivay Agency, मुझे "${activeService.title}" सेवा के बारे में जानकारी चाहिए।`
                : `Hello Shivay Agency, I would like details on ${activeService.title}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent-ink hover:underline underline-offset-4 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {language === 'hi'
              ? `"${activeService.title}" पर WhatsApp पूछें`
              : `Ask on WhatsApp about ${activeService.title}`}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleServices.map((service) => {
            const selected = service.id === activeService.id;
            return (
              <article
                key={service.id}
                className={`rounded-card p-6 sm:p-8 flex flex-col justify-between border transition-colors ${
                  selected
                    ? 'bg-accent-tint border-accent'
                    : 'bg-neutral-50 dark:bg-[#141414] border-neutral-200 dark:border-[#333333] hover:border-neutral-400 dark:hover:border-[#555555]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    <span>{service.tagline}</span>
                    <span className="font-mono text-accent-ink font-semibold">
                      {service.pillar}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {service.index}. {service.title}
                  </h2>

                  <p className="mt-3 text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E]">
                    <p className="text-xs font-semibold text-accent-ink">
                      {ui.common.problemSolvedLabel}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-neutral-700 dark:text-[#D4D4D4]">
                      {service.problemSolved}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-neutral-700 dark:text-[#D4D4D4] flex items-baseline gap-2.5"
                      >
                        <span
                          className="font-mono text-xs text-accent-ink shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'text-accent-ink'
                        : 'text-neutral-700 dark:text-[#D4D4D4] hover:text-accent-ink hover:underline underline-offset-4'
                    }`}
                  >
                    {selected
                      ? language === 'hi'
                        ? 'चयनित सेवा'
                        : 'Selected Scope'
                      : ui.common.viewServiceScope}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'contact', serviceId: service.id })}
                    className="px-4 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {ui.common.inquireNow}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Service Detailed Specification Panel */}
        <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-300 dark:border-[#454545] rounded-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 dark:text-[#A3A3A3]">
              <span>
                {language === 'hi' ? 'सेवा का विस्तृत विवरण' : 'Service Specification'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-accent-ink font-semibold">
                {activeService.index} · {activeService.pillar}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {activeService.title}
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                {ui.common.whoIsItFor}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {activeService.idealFor}
              </p>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-[#2E2E2E]">
              <p className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] mb-3">
                {ui.common.outcomesLabel}
              </p>
              <ul className="space-y-2.5">
                {activeService.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="text-sm text-neutral-700 dark:text-[#D4D4D4] flex items-baseline gap-2.5"
                  >
                    <span
                      className="font-mono text-xs text-accent-ink shrink-0"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#2E2E2E] rounded-xl p-6 space-y-5">
            <div>
              <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.relatedCaseStudy}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                {relatedProject.client}: {relatedProject.title}
              </h3>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-accent-ink">
                {relatedProject.metricValue}{' '}
                <span className="text-xs font-sans font-normal text-neutral-500 dark:text-[#A3A3A3]">
                  {relatedProject.metricLabel}
                </span>
              </p>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'project', projectId: relatedProject.id })}
                className="text-xs font-medium text-neutral-700 dark:text-[#D4D4D4] hover:text-accent-ink hover:underline underline-offset-4 cursor-pointer"
              >
                {ui.common.readCaseStudy}
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'contact', serviceId: activeService.id })}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.common.requestProposal}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3-Step Delivery Process */}
        <div className="pt-6 border-t border-neutral-200 dark:border-[#262626]">
          <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
            {language === 'hi' ? 'कार्यप्रणाली' : 'Execution Cadence'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
            {language === 'hi' ? 'हर प्रोजेक्ट किस प्रकार पूरा होता है' : 'How Every Engagement Runs'}
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveryProcess.map((item) => (
              <div
                key={item.step}
                className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-2.5"
              >
                <p className="font-mono text-xs text-accent-ink">{item.step}</p>
                <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PortfolioSection
        id="services-portfolio"
        onOpenAddDemo={onOpenAddDemo}
        showViewAllLink
        surface="subtle"
      />

      <PageKnowledgeBase pageKey="services" />

      <ConsultationSection
        id="services-consultation"
        preselectedServiceTitle={activeService.title}
      />
    </div>
  );
}
