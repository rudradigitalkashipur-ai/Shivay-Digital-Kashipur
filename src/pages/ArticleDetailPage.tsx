import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getInsights, getServices } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';

interface ArticleDetailPageProps {
  articleId: string;
}

export function ArticleDetailPage({ articleId }: ArticleDetailPageProps) {
  const { language } = usePreferences();
  const insights = getInsights(language);
  const services = getServices(language);
  const ui = getUiStrings(language);

  const article = insights.find((item) => item.id === articleId) || insights[0];
  const related = insights.filter((item) => item.id !== article.id);

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <button
          type="button"
          onClick={() => navigateTo({ page: 'blog' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-[#A3A3A3] hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {language === 'hi' ? 'नॉलेज बेस पर वापस जाएं' : 'Back to Knowledge Base'}
        </button>

        <header className="mt-6 pb-8 border-b border-neutral-200 dark:border-[#262626]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-[#A3A3A3]">
            <span>{article.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{article.author}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-[#00E676]">
              {article.readTime}
            </span>
          </div>
          <h1
            className="mt-3 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.1] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-[#D4D4D4] leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        {article.coverImage && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 dark:border-[#333333] aspect-video bg-neutral-100 dark:bg-[#161616]">
            <ResilientImage
              src={article.coverImage}
              alt={article.coverAlt || article.title}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 space-y-8 max-w-[68ch]">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base text-neutral-700 dark:text-[#B8B8B8] leading-[1.7]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold">
              {language === 'hi'
                ? 'इस रणनीति को अपने व्यवसाय में लागू करें'
                : 'Apply these playbooks to your brand'}
            </p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-[#A3A3A3]">
              {language === 'hi'
                ? `${article.author} टीम से सीधे परामर्श मांगें।`
                : `Request a consultation directly with ${article.author}.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo({ page: 'contact', serviceId: services[0].id })}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {ui.common.requestConsultation}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-neutral-200 dark:border-[#262626]">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3] mb-5">
              {language === 'hi' ? 'अन्य संबंधित गाइड्स पढ़ें' : 'Continue Reading'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.slice(0, 2).map((item) => (
                <article
                  key={item.id}
                  className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                      {item.topic} ·{' '}
                      <span className="font-mono tabular-nums">{item.readTime}</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold">{item.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'post', articleId: item.id })}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4 cursor-pointer self-start"
                  >
                    {ui.common.readFullBrief}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
