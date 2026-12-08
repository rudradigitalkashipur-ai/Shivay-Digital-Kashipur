import { ArrowRight } from 'lucide-react';
import {
  AGENCY_ASSETS,
  AGENCY_CONTACT,
  getInsights,
  getKeyMetrics,
  getServices,
  getTestimonials,
  type PortfolioProject,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ResilientImage } from '../components/ResilientImage';
import { PortfolioSection } from '../components/PortfolioSection';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

interface AboutPageProps {
  onOpenAddDemo?: (project?: PortfolioProject) => void;
}

export function AboutPage({ onOpenAddDemo }: AboutPageProps) {
  const { language } = usePreferences();
  const ui = getUiStrings(language);
  const services = getServices(language);
  const metrics = getKeyMetrics(language);
  const testimonials = getTestimonials(language);
  const insights = getInsights(language);

  const operatingPillars =
    language === 'hi'
      ? [
          {
            index: '01',
            title: 'सर्च और लोकल विज़िबिलिटी पहले',
            description:
              'हर प्रोजेक्ट की शुरुआत तकनीकी स्पष्टता—मोबाइल स्पीड, On-Page SEO और Google Business Profile ऑप्टिमाइजेशन—से होती है ताकि खरीदार आपको पहले खोजें।',
          },
          {
            index: '02',
            title: 'एकीकृत ब्रांड और कंटेंट सिस्टम',
            description:
              'बिखरी पोस्ट्स की जगह हम लोगो, ब्रोशर, रील्स स्क्रिप्ट, थंबनेल और मासिक कंटेंट कैलेंडर का पूरा ब्रांड ढांचा तैयार करते हैं।',
          },
          {
            index: '03',
            title: '24/7 WhatsApp और ChatBot ऑटोमेशन',
            description:
              'WhatsApp कैटलॉग, ईमेल फॉलो-अप और Daily Enquiry व FAQ ChatBots सुनिश्चित करते हैं कि कोई भी ग्राहक पूछताछ बिना उत्तर के न रहे।',
          },
        ]
      : [
          {
            index: '01',
            title: 'Search & Local Discovery First',
            description:
              'Every brand engagement begins with technical clarity—mobile speed, On-Page SEO, and Google Business Profile optimization matched to buyer search intent.',
          },
          {
            index: '02',
            title: 'Cohesive Brand & Content Systems',
            description:
              'Instead of ad-hoc posts, we establish unified brand guidelines, logos, brochures, scripted Reels calendars, and executive templates.',
          },
          {
            index: '03',
            title: '24/7 WhatsApp & ChatBot Automation',
            description:
              'WhatsApp Business catalogs, Daily Enquiry ChatBots, and automated email follow-ups ensure interested prospects receive instant clarity.',
          },
        ];

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      {/* Header Band */}
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
              {ui.nav.about} · {AGENCY_CONTACT.regionalOrigin}
            </p>
            <h1
              className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight max-w-3xl"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi'
                ? 'डिजिटल ग्रोथ, ऑटोमेशन द्वारा सफलता'
                : AGENCY_CONTACT.slogan}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] max-w-2xl leading-relaxed">
              {language === 'hi'
                ? 'Shivay Digital Marketing Agency (Shivay Growth Studio) सोशल मीडिया, कंटेंट क्रिएशन, वेब इंजीनियरिंग और AI ChatBot ऑटोमेशन को जोड़कर हर बिज़नेस के लिए नियमित ग्राहक लीड्स बनाती है।'
                : 'Shivay Digital Marketing Agency pairs performance strategy, web engineering, and conversational automation to build predictable inbound pipelines.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-card overflow-hidden border border-neutral-700 dark:border-[#D4D4D4] bg-[#F5F5F5] p-2">
              <ResilientImage
                src={AGENCY_ASSETS.growthLogo}
                alt="SHIVAY GROWTH STUDIO official crest with Trishul and upward arrow"
                fallbackTitle="SHIVAY GROWTH STUDIO"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Story & Studio Photos */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-card border border-neutral-200 dark:border-[#333333] bg-neutral-100 dark:bg-[#161616] min-h-[280px]">
            <ResilientImage
              src={AGENCY_ASSETS.teamStrategy}
              alt="Shivay Digital Kashipur marketing strategists reviewing campaign analytics and notes"
              fallbackTitle="Shivay Digital Kashipur Team"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-1">
            <div className="space-y-4">
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {language === 'hi'
                  ? 'काशीपुर से शुरुआत · वैश्विक डिलीवरी'
                  : 'Kashipur Roots · Global Client Delivery'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {language === 'hi'
                  ? 'केवल दिखावे नहीं, वास्तविक ग्राहक लीड और मापने योग्य ग्रोथ के लिए निर्मित।'
                  : 'Built for measurable customer acquisition, not vanity impressions.'}
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {language === 'hi'
                  ? `${AGENCY_CONTACT.fullName} (${AGENCY_CONTACT.addressLine1}, ${AGENCY_CONTACT.regionalOrigin}) के साथ हम बिज़नेस मालिकों के साथ सीधे काम करते हैं—ताकि वेबसाइट, WhatsApp, Google बिज़नेस और सोशल मीडिया एक साथ मिलकर लीड्स दें।`
                  : `Operating as ${AGENCY_CONTACT.fullName} (${AGENCY_CONTACT.addressLine1}, ${AGENCY_CONTACT.regionalOrigin}), we bridge brand clarity and automated conversion for businesses across India and globally.`}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {language === 'hi'
                  ? 'हमारी पूरी वेबसाइट भी एक मोबाइल-फ्रेंडली नॉलेज बेस और हिंदी-अंग्रेजी द्विभाषी अनुभव के रूप में डिज़ाइन की गई है ताकि हर ग्राहक आसानी से सारी सेवाएं समझ सके।'
                  : 'From clear 8-pillar scope specifications to bilingual mobile-first workflows, every deliverable ties directly to client proposals, organic discovery, and team hours saved.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'services', serviceId: services[0].id })}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.common.exploreAllServices}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo({ page: 'gallery' })}
                className="px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#454545] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'स्टूडियो गैलरी व ब्लूप्रिंट्स देखें' : 'Explore Studio Gallery'}
              </button>
            </div>
          </div>
        </div>

        {/* 4-column quantitative proof strip */}
        <div className="mt-14 pt-10 border-t border-neutral-200 dark:border-[#262626] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight text-accent-ink">
                {item.value}
              </p>
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Operating Pillars */}
      <section className="py-14 lg:py-20 bg-neutral-100 dark:bg-[#161616] border-y border-neutral-200 dark:border-[#262626]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-neutral-200 dark:border-[#2E2E2E]">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'हम कैसे काम करते हैं' : 'How We Work'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {language === 'hi' ? 'हमारी तीन प्रमुख कार्य-प्रणालियां' : 'Three Operating Disciplines'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {operatingPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] rounded-card p-6 sm:p-7 space-y-3"
              >
                <p className="font-mono text-xs text-accent-ink">
                  {pillar.index}
                </p>
                <h3 className="font-display text-xl font-bold">{pillar.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PortfolioSection
        id="about-portfolio"
        onOpenAddDemo={onOpenAddDemo}
        showViewAllLink
        surface="white"
      />

      {/* Client Testimonials & Insights Links */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16 border-t border-neutral-200 dark:border-[#262626]">
        <div>
          <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
            {ui.common.testimonialsEyebrow}
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-[#2E2E2E] border-y border-neutral-200 dark:border-[#2E2E2E]">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-6"
              >
                <p className="text-base sm:text-lg leading-relaxed">“{item.quote}”</p>
                <footer>
                  <p className="font-display text-sm font-bold">
                    {item.author} — {item.role}, {item.company}
                  </p>
                  <p className="mt-1.5 font-mono tabular-nums text-xs text-accent-ink">
                    {item.outcome}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-[#262626]">
            <div>
              <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                {ui.common.insightsEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                {ui.common.insightsHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo({ page: 'blog' })}
              className="text-sm font-semibold text-accent-ink hover:underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              {ui.common.viewAllInsights}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {insights.map((article) => (
              <article
                key={article.id}
                className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
                    {article.topic} ·{' '}
                    <span className="font-mono tabular-nums">{article.readTime}</span>
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold">{article.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo({ page: 'post', articleId: article.id })}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:underline underline-offset-4 cursor-pointer self-start"
                >
                  {ui.common.readArticle}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageKnowledgeBase pageKey="about" />
    </div>
  );
}
