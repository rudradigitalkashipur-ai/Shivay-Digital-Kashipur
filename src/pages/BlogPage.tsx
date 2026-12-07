import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { AGENCY_ASSETS, getInsights, type InsightArticle } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';

type TopicFilter = 'All' | InsightArticle['topic'];

export function BlogPage() {
  const { language } = usePreferences();
  const insights = getInsights(language);
  const ui = getUiStrings(language);

  const [topicFilter, setTopicFilter] = useState<TopicFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const topicFilters: { id: TopicFilter; label: string }[] = [
    { id: 'All', label: language === 'hi' ? 'सभी विषय' : 'All Topics' },
    { id: 'Lead Generation', label: 'Lead Generation' },
    { id: 'Growth Strategy', label: 'Growth Strategy' },
    { id: 'Social & Search', label: 'Social & Search' },
    { id: 'Automation & ChatBot', label: 'Automation & ChatBot' },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = insights.filter((article) => {
    const matchesTopic = topicFilter === 'All' || article.topic === topicFilter;
    const matchesQuery =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.topic.toLowerCase().includes(normalizedQuery);
    return matchesTopic && matchesQuery;
  });

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
            {ui.common.insightsEyebrow}
          </p>
          <h1
            className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {ui.common.insightsHeading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] max-w-2xl leading-relaxed">
            {language === 'hi'
              ? 'ऑन-पेज SEO, Google बिज़नेस प्रोफाइल, रील्स कंटेंट, WhatsApp कैटलॉग और AI ChatBot ऑटोमेशन पर व्यावहारिक मार्गदर्शिका।'
              : 'Detailed playbooks explaining how our services solve client discovery, lead generation, and automation bottlenecks.'}
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-neutral-200 dark:border-[#262626]">
          <div
            role="group"
            aria-label="Filter insights by topic"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] rounded-lg self-start"
          >
            {topicFilters.map((topic) => {
              const active = topicFilter === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setTopicFilter(topic.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                      : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-neutral-400 dark:text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'hi' ? 'नॉलेज बेस में खोजें...' : 'Search knowledge base...'}
              aria-label="Search insights"
              className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-50 dark:bg-[#161616] border border-neutral-300 dark:border-[#333333] rounded-lg text-[#0A0A0A] dark:text-[#F5F5F5] placeholder:text-neutral-400 dark:placeholder:text-[#737373] focus:border-[#00E676] focus:outline-none"
            />
          </div>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-14 text-center border border-neutral-200 dark:border-[#262626] rounded-2xl mt-8 bg-neutral-50 dark:bg-[#161616]">
            <p className="text-base text-neutral-700 dark:text-[#D4D4D4]">
              {language === 'hi'
                ? `“${searchQuery}” से मेल खाने वाला कोई लेख नहीं मिला।`
                : `No guides match “${searchQuery}”.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setTopicFilter('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg cursor-pointer"
            >
              {language === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video overflow-hidden bg-neutral-200 dark:bg-[#0A0A0A] border-b border-neutral-200 dark:border-[#2E2E2E]">
                    <ResilientImage
                      src={article.coverImage || AGENCY_ASSETS.heroStudio}
                      alt={article.coverAlt || article.title}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      <span>{article.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-700 dark:text-[#00E676]">
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-neutral-200 dark:border-[#2E2E2E] flex items-center justify-between gap-4">
                  <span className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    {article.author} · {article.publishedLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: article.id })}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {ui.common.readFullBrief}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
