import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { getPortfolioProjects, getServices } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { useDemoWork } from '../context/DemoWorkContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

interface ProjectDetailPageProps {
  projectId: string;
}

export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const { language } = usePreferences();
  const { customDemos } = useDemoWork();
  const projects = [...customDemos, ...getPortfolioProjects(language)];
  const services = getServices(language);

  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? projects[currentIndex] : projects[0];
  const nextProject = projects[(Math.max(0, currentIndex) + 1) % projects.length];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'portfolio' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-[#A3A3A3] hover:text-accent-ink transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {language === 'hi' ? 'पोर्टफोलियो पर वापस जाएं' : 'Back to Portfolio'}
        </button>

        <header className="mt-6 pb-8 border-b border-neutral-200 dark:border-[#262626]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
          </div>
          <h1
            className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight max-w-4xl"
            style={{ textWrap: 'balance' }}
          >
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-[#B8B8B8] leading-relaxed max-w-3xl">
            {project.summary}
          </p>
        </header>

        <div className="mt-8 overflow-hidden rounded-card border border-neutral-200 dark:border-[#333333] aspect-16/10 bg-neutral-100 dark:bg-[#161616]">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {(project.demoHtml || (project.demoUrl && project.demoUrl.startsWith('/'))) && (
          <section className="mt-8 rounded-card border border-neutral-200 dark:border-[#333333] overflow-hidden bg-neutral-50 dark:bg-[#141414]">
            <div className="px-5 py-3.5 border-b border-neutral-200 dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-accent-ink">
                  {language === 'hi' ? 'लाइव इंटरैक्टिव डेमो प्रीव्यू' : 'Interactive Live Demo'}
                </p>
                <p className="text-xs text-neutral-600 dark:text-[#A3A3A3]">
                  {language === 'hi'
                    ? 'आप इस लाइव डेमो को सीधे नीचे प्रीव्यू विंडो में टेस्ट कर सकते हैं।'
                    : 'Test the interactive demo directly inside the preview below.'}
                </p>
              </div>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap"
                >
                  {language === 'hi' ? 'फुल-स्क्रीन डेमो खोलें' : 'Open Full-Screen Demo'}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            {project.demoHtml ? (
              <iframe
                srcDoc={project.demoHtml}
                sandbox="allow-scripts allow-forms"
                title={project.title}
                className="w-full h-[520px] bg-white border-0"
              />
            ) : (
              <iframe
                src={project.demoUrl}
                title={project.title}
                className="w-full h-[460px] bg-white border-0"
              />
            )}
          </section>
        )}

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-neutral-200 dark:border-[#262626]">
          <div>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'प्रमाणित परिणाम' : 'Measured Outcome'}
            </p>
            <p className="mt-1 font-mono tabular-nums text-3xl font-bold text-accent-ink">
              {project.metricValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'मुख्य मानक' : 'Primary Metric'}
            </p>
            <p className="mt-1 text-base font-medium">{project.metricLabel}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'अवधि' : 'Delivery Window'}
            </p>
            <p className="mt-1 font-mono tabular-nums text-base font-medium">{project.timeframe}</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <section>
              <h2 className="font-display text-xl font-bold">
                {language === 'hi' ? '01. ग्राहक की चुनौती' : '01. Operational Challenge'}
              </h2>
              <p className="mt-3 text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {project.challenge}
              </p>
            </section>

            <section className="pt-6 border-t border-neutral-200 dark:border-[#262626]">
              <h2 className="font-display text-xl font-bold">
                {language === 'hi' ? '02. एजेंसी समाधान और क्रियान्वयन' : '02. Agency Execution'}
              </h2>
              <p className="mt-3 text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {project.solution}
              </p>
            </section>
          </div>

          <aside className="lg:col-span-5 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold">
                {language === 'hi' ? 'शामिल डिलीवरेबल्स' : 'Scope Deliverables'}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((item) => (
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

            <div className="pt-5 border-t border-neutral-200 dark:border-[#2E2E2E] space-y-2.5">
              {project.id === 'shivay-clinic-ai' && (
                <button
                  type="button"
                  onClick={() => navigateTo({ page: 'medical' })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0D47A1] hover:bg-blue-900 rounded-control transition-colors whitespace-nowrap cursor-pointer"
                >
                  {language === 'hi' ? 'शिवय क्लिनिक AI ऐप खोलें' : 'Launch Shivay Clinic AI App'}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              {project.id === 'shivay-gym-ai' && (
                <button
                  type="button"
                  onClick={() => navigateTo({ page: 'gym' })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#FF6D00] hover:bg-orange-600 rounded-control transition-colors whitespace-nowrap cursor-pointer"
                >
                  {language === 'hi' ? 'शिवय जिम AI ऐप खोलें' : 'Launch Shivay Gym AI App'}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              {project.id === 'devidass-bakery-saas' && (
                <button
                  type="button"
                  onClick={() => navigateTo({ page: 'bakery' })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#128c7e] hover:bg-[#0d7266] rounded-control transition-colors whitespace-nowrap cursor-pointer"
                >
                  {language === 'hi' ? 'देविदास बेकरी SaaS ऐप खोलें' : 'Launch Devidass Bakery SaaS App'}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#404040] hover:border-accent rounded-control transition-colors whitespace-nowrap"
                >
                  {language === 'hi' ? 'लाइव डेमो खोलें' : 'Open Live Demo'}
                  <ExternalLink className="w-4 h-4 text-accent-ink" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() =>
                  navigateTo({
                    page: 'contact',
                    serviceId: project.recommendedServiceId || services[0].id,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap cursor-pointer"
              >
                {language === 'hi'
                  ? 'अपने व्यवसाय के लिए ऐसा ही प्रोजेक्ट मांगें'
                  : 'Request Similar Scope'}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>

        <div className="mt-14 pt-8 border-t border-neutral-200 dark:border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
            {language === 'hi' ? 'अगला प्रोजेक्ट' : 'Next Project'}
          </span>
          <button
            type="button"
            onClick={() => navigateTo({ page: 'project', projectId: nextProject.id })}
            className="inline-flex items-center gap-2 text-base font-display font-bold hover:text-accent-ink transition-colors cursor-pointer"
          >
            {nextProject.client}: {nextProject.title}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <PageKnowledgeBase pageKey="portfolio" />
    </div>
  );
}
