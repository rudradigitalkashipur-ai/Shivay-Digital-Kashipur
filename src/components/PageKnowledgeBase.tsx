import { ArrowRight } from 'lucide-react';
import { getInsights, getPageKnowledgeBase, type PageKnowledgeKey } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { buildHashUrl, navigateTo } from '../types/routes';

interface PageKnowledgeBaseProps {
  pageKey: PageKnowledgeKey;
}

export function PageKnowledgeBase({ pageKey }: PageKnowledgeBaseProps) {
  const { language } = usePreferences();
  const kb = getPageKnowledgeBase(pageKey, language);
  const insights = getInsights(language);
  const ui = getUiStrings(language);

  const relatedArticles = insights.filter((article) =>
    kb.relatedArticleIds.includes(article.id)
  );

  const quickLinks = [
    { label: ui.nav.home, route: { page: 'home' } as const },
    { label: ui.nav.services, route: { page: 'services' } as const },
    { label: ui.nav.portfolio, route: { page: 'portfolio' } as const },
    { label: ui.nav.gallery, route: { page: 'gallery' } as const },
    { label: ui.nav.about, route: { page: 'about' } as const },
    { label: ui.nav.contact, route: { page: 'contact' } as const },
  ];

  return (
    <section className="bg-neutral-50 dark:bg-[#111111] text-[#0A0A0A] dark:text-[#F5F5F5] border-t border-neutral-200 dark:border-[#262626]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-10">
        {/* Explanation & Problems Solved */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium text-emerald-700 dark:text-[#00E676]">
              {kb.kicker}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {kb.heading}
            </h2>
            <p className="text-xs font-semibold text-neutral-500 dark:text-[#A3A3A3] pt-1">
              {ui.knowledgeBase.whatThisSectionCovers}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-[#B8B8B8] leading-relaxed">
              {kb.whatThisPageIs}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3]">
              {ui.knowledgeBase.problemsWeSolveHeading}
            </p>
            <div className="grid grid-cols-1 gap-4">
              {kb.problemsSolved.map((item) => (
                <div
                  key={item.problem}
                  className="p-5 rounded-xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#2E2E2E] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
                >
                  <div className="sm:col-span-5 space-y-1">
                    <span className="text-xs font-semibold text-neutral-500 dark:text-[#A3A3A3]">
                      {ui.knowledgeBase.problemTag}
                    </span>
                    <p className="text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {item.problem}
                    </p>
                  </div>
                  <div className="sm:col-span-7 space-y-1 sm:pl-5 sm:border-l border-neutral-200 dark:border-[#2E2E2E]">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-[#00E676]">
                      {ui.knowledgeBase.solutionTag}
                    </span>
                    <p className="text-sm text-neutral-700 dark:text-[#D4D4D4] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Knowledge Base Blogs + Inter-page Navigation */}
        <div className="pt-8 border-t border-neutral-200 dark:border-[#262626] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3]">
                {ui.knowledgeBase.relatedBlogsHeading}
              </p>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'blog' })}
                className="text-xs font-semibold text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                {ui.common.viewAllInsights}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((article) => (
                <article
                  key={article.id}
                  className="p-5 rounded-xl bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#2E2E2E] flex flex-col justify-between space-y-4"
                >
                  <div>
                    <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      {article.topic} ·{' '}
                      <span className="font-mono tabular-nums text-emerald-700 dark:text-[#00E676]">
                        {article.readTime}
                      </span>
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: article.id })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4 cursor-pointer self-start"
                  >
                    {ui.common.readArticle}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold text-neutral-600 dark:text-[#A3A3A3]">
              {ui.knowledgeBase.quickPageLinks}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.route.page}
                  href={buildHashUrl(link.route)}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#181818] border border-neutral-200 dark:border-[#2E2E2E] hover:border-[#00E676] text-xs sm:text-sm font-medium text-[#0A0A0A] dark:text-[#F5F5F5] flex items-center justify-between gap-2 transition-colors whitespace-nowrap"
                >
                  <span className="truncate">{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-700 dark:text-[#00E676] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
