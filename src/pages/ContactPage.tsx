import { ArrowRight, ClipboardCheck, ExternalLink, Headset, MapPin, MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT, buildWhatsAppUrl, getServices } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ConsultationSection } from '../components/ConsultationSection';
import { PageKnowledgeBase } from '../components/PageKnowledgeBase';

interface ContactPageProps {
  initialServiceId?: string;
  onOpenFreeAudit: () => void;
  onOpenLiveAdvisor: () => void;
}

export function ContactPage({ initialServiceId, onOpenFreeAudit, onOpenLiveAdvisor }: ContactPageProps) {
  const { language } = usePreferences();
  const services = getServices(language);
  const ui = getUiStrings(language);

  const matchedService = services.find((s) => s.id === initialServiceId);

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
              {language === 'hi'
                ? 'संपर्क करें · रणनीति और पूछताछ'
                : 'Contact Us · Strategy & Inquiries'}
            </p>
            <h1
              className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi' ? 'Shivay Growth Studio से जुड़ें' : 'Connect With Shivay Growth Studio'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 dark:text-[#404040] leading-relaxed">
              {language === 'hi'
                ? 'नीचे दिया गया पूछताछ फॉर्म भरें, फ्री ग्रोथ ऑडिट खोलें या सीधे WhatsApp पर अपनी आवश्यकता साझा करें।'
                : 'Submit an inquiry below, open our Free Growth Audit guide, or connect directly on WhatsApp.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={onOpenLiveAdvisor}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headset className="w-4 h-4" aria-hidden="true" />
              {ui.liveAdvisor.triggerLabel}
            </button>

            <button
              type="button"
              onClick={onOpenFreeAudit}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#F5F5F5] dark:text-[#0A0A0A] border border-neutral-600 dark:border-[#B8B8B8] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              {ui.hero.freeAuditBtn}
            </button>

            <button
              type="button"
              onClick={() => navigateTo({ page: 'services' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F5F5] bg-neutral-800 dark:bg-[#0A0A0A] hover:bg-neutral-700 dark:hover:bg-[#262626] rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.common.exploreAllServices}
              <ArrowRight className="w-4 h-4 text-white dark:text-accent-ink" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <ConsultationSection
        id="contact-page-form"
        preselectedServiceTitle={matchedService?.title}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-2.5">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'एजेंसी कार्यालय' : 'Agency Office'}
            </p>
            <h2 className="font-display text-lg font-bold">{AGENCY_CONTACT.fullName}</h2>
            <p className="text-sm font-medium text-neutral-800 dark:text-[#E5E5E5]">
              {AGENCY_CONTACT.addressLine1}
            </p>
            <p className="text-sm text-neutral-600 dark:text-[#B8B8B8]">
              {AGENCY_CONTACT.addressLine2}
            </p>
            <div className="pt-1">
              <a
                href={AGENCY_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {language === 'hi' ? 'Yash Cloth House लोकेशन देखें' : 'Yash Cloth House on Google Maps'}
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-2">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'भारत संचालन केंद्र' : 'Operations & Hours'}
            </p>
            <h2 className="font-display text-lg font-bold">Kashipur, Uttarakhand</h2>
            <p className="text-sm text-neutral-600 dark:text-[#B8B8B8]">
              {AGENCY_CONTACT.regionalOrigin}
            </p>
            <p className="text-sm text-neutral-500 dark:text-[#A3A3A3]">
              Mon – Sat · 10:00 AM – 6:30 PM IST
            </p>
          </div>

          <div className="bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card p-6 space-y-2.5">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'त्वरित संपर्क चैनल' : 'Direct Channels'}
            </p>
            <h2 className="font-display text-lg font-bold">
              {language === 'hi' ? '1 कार्यदिवस में उत्तर' : '1-Day Response SLA'}
            </h2>
            <p className="text-sm">
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="text-accent-ink hover:underline underline-offset-4"
              >
                {AGENCY_CONTACT.email}
              </a>
            </p>
            <div className="space-y-1 text-sm font-mono tabular-nums text-neutral-700 dark:text-[#D4D4D4]">
              <p>
                <a href={AGENCY_CONTACT.phoneHref} className="hover:underline underline-offset-4">
                  {AGENCY_CONTACT.whatsappBusinessDisplay}
                </a>{' '}
                <span className="font-sans text-xs text-neutral-500 dark:text-[#A3A3A3]">
                  ({language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'})
                </span>
              </p>
              <p>
                <a
                  href={AGENCY_CONTACT.secondaryPhoneHref}
                  className="hover:underline underline-offset-4"
                >
                  {AGENCY_CONTACT.whatsappSecondaryDisplay}
                </a>{' '}
                <span className="font-sans text-xs text-neutral-500 dark:text-[#A3A3A3]">
                  (WhatsApp)
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={buildWhatsAppUrl(ui.common.whatsappGreeting, AGENCY_CONTACT.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'}
              </a>
              <a
                href={buildWhatsAppUrl(
                  ui.common.whatsappGreeting,
                  AGENCY_CONTACT.whatsappSecondaryNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {language === 'hi' ? 'WhatsApp चैट' : 'WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <PageKnowledgeBase pageKey="contact" />
    </div>
  );
}
