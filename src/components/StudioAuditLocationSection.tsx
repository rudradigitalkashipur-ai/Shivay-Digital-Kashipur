import {
  ClipboardCheck,
  ExternalLink,
  Headset,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  AGENCY_ASSETS,
  AGENCY_CONTACT,
  buildWhatsAppUrl,
  getFreeAuditGuide,
} from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { ResilientImage } from './ResilientImage';

interface StudioAuditLocationSectionProps {
  onOpenFreeAudit: () => void;
  onOpenLiveAdvisor: () => void;
}

export function StudioAuditLocationSection({
  onOpenFreeAudit,
  onOpenLiveAdvisor,
}: StudioAuditLocationSectionProps) {
  const { language, designTemplate } = usePreferences();
  const auditGuide = getFreeAuditGuide(language);
  const ui = getUiStrings(language);

  return (
    <section
      id="studio-audit-location"
      aria-labelledby="studio-audit-heading"
      className="py-16 lg:py-24 bg-white dark:bg-[#0A0A0A] border-t border-neutral-200 dark:border-[#262626] transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-200 dark:border-[#262626]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi'
                ? 'फ्री ग्रोथ ऑडिट और कार्यालय लोकेशन'
                : 'Free Growth Audit & Studio Location'}
            </p>
            <h2
              id="studio-audit-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] dark:text-[#F5F5F5]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'hi'
                ? '4-स्तरीय बिज़नेस ऑडिट और काशीपुर स्टूडियो डेस्क'
                : '4-Pillar Growth Audit & Kashipur Studio Desk'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={onOpenFreeAudit}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              {ui.hero.freeAuditBtn}
            </button>
            <button
              type="button"
              onClick={onOpenLiveAdvisor}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#404040] hover:border-accent rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headset className="w-4 h-4 text-accent-ink" aria-hidden="true" />
              {ui.liveAdvisor.triggerLabel}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Inline 4-Pillar Free Audit Overview */}
          <div
            className={`lg:col-span-7 flex flex-col justify-between bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-[#333333] p-6 sm:p-8 ${
              designTemplate === 'swiss' ? '' : 'rounded-card'
            }`}
          >
            <div className="space-y-2 pb-6 border-b border-neutral-200 dark:border-[#262626]">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                {auditGuide.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                {auditGuide.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6">
              {auditGuide.auditPillars.map((pillar) => (
                <div key={pillar.index} className="space-y-1.5">
                  <p className="font-mono text-xs font-semibold text-accent-ink">
                    {pillar.index}
                  </p>
                  <h4 className="font-display text-base font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                    {pillar.whatWeCheck}
                  </p>
                  <p className="text-xs font-medium text-accent-ink pt-0.5">
                    → {pillar.clientBenefit}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-neutral-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-neutral-600 dark:text-[#A3A3A3]">
                {language === 'hi'
                  ? '24 घंटे के भीतर व्यक्तिगत ऑडिट चेकलिस्ट और प्राथमिकता रोडमैप'
                  : 'Delivered within 24 hours with prioritized quick-wins'}
              </p>
              <button
                type="button"
                onClick={onOpenFreeAudit}
                className="text-xs font-semibold text-accent-ink hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                {ui.common.freeAuditTrigger} →
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Shivay Growth Studio Location & Live Advisor */}
          <div
            className={`lg:col-span-5 flex flex-col justify-between bg-neutral-50 dark:bg-[#141414] border border-neutral-200 dark:border-[#333333] p-6 sm:p-8 ${
              designTemplate === 'swiss' ? '' : 'rounded-card'
            }`}
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3.5 pb-5 border-b border-neutral-200 dark:border-[#262626]">
                <div className="w-14 h-14 rounded-control overflow-hidden border border-neutral-200 dark:border-[#333333] bg-[#F7F7F5] shrink-0">
                  <ResilientImage
                    src={AGENCY_ASSETS.growthLogo}
                    alt="Shivay Growth Studio crest"
                    fallbackTitle="SHIVAY"
                    className="w-full h-full object-contain p-0.5"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
                    {language === 'hi' ? 'आधिकारिक स्टूडियो पता' : 'Official Studio Address'}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-[#F5F5F5] truncate">
                    {AGENCY_CONTACT.fullName}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-accent-ink shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
                      {AGENCY_CONTACT.addressLine1}
                    </p>
                    <p className="text-neutral-600 dark:text-[#B8B8B8]">
                      {AGENCY_CONTACT.addressLine2}
                    </p>
                    <a
                      href={AGENCY_CONTACT.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline underline-offset-4 pt-1"
                    >
                      <span>
                        {language === 'hi'
                          ? 'Google Maps पर Yash Cloth House देखें'
                          : 'Open Yash Cloth House on Google Maps'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2">
                  <Phone className="w-4 h-4 text-accent-ink shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1 font-mono text-xs sm:text-sm tabular-nums">
                    <p>
                      <a
                        href={AGENCY_CONTACT.phoneHref}
                        className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] hover:underline underline-offset-4"
                      >
                        {AGENCY_CONTACT.whatsappBusinessDisplay}
                      </a>{' '}
                      <span className="font-sans text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        ({language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'})
                      </span>
                    </p>
                    <p>
                      <a
                        href={AGENCY_CONTACT.secondaryPhoneHref}
                        className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] hover:underline underline-offset-4"
                      >
                        {AGENCY_CONTACT.whatsappSecondaryDisplay}
                      </a>{' '}
                      <span className="font-sans text-xs text-neutral-500 dark:text-[#A3A3A3]">
                        (WhatsApp)
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 dark:border-[#262626] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenLiveAdvisor}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap cursor-pointer"
              >
                <Headset className="w-4 h-4" aria-hidden="true" />
                {ui.liveAdvisor.triggerLabel}
              </button>
              <a
                href={buildWhatsAppUrl(ui.common.whatsappGreeting, AGENCY_CONTACT.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-accent-ink bg-accent-tint border border-accent-line hover:border-accent rounded-control transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {ui.hero.whatsappBtn}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
