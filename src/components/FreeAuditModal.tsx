import { useState } from 'react';
import { AGENCY_ASSETS, AGENCY_CONTACT, buildWhatsAppUrl, getFreeAuditGuide } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';
import { ArrowRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface FreeAuditModalProps {
  open: boolean;
  onClose: () => void;
}

export function FreeAuditModal({ open, onClose }: FreeAuditModalProps) {
  const { language } = usePreferences();
  const auditGuide = getFreeAuditGuide(language);
  const ui = getUiStrings(language);

  const [businessName, setBusinessName] = useState('');
  const [websiteOrSocial, setWebsiteOrSocial] = useState('');
  const [contactDetail, setContactDetail] = useState('');
  const [priorityFocus, setPriorityFocus] = useState('All 4 Pillars (Full Audit)');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) {
      setError(
        language === 'hi'
          ? 'कृपया अपने बिज़नेस या ब्रांड का नाम दर्ज करें।'
          : 'Please enter your business or brand name.'
      );
      return;
    }
    if (!contactDetail.trim() || contactDetail.trim().length < 5) {
      setError(
        language === 'hi'
          ? 'कृपया अपना वैध WhatsApp नंबर या ईमेल पता दर्ज करें।'
          : 'Please enter a valid WhatsApp number or email address.'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappAuditText =
    language === 'hi'
      ? `नमस्ते Shivay Agency, मुझे "${businessName || 'My Business'}" (${websiteOrSocial || 'Social/Web'}) के लिए फ्री डिजिटल ग्रोथ ऑडिट चाहिए। प्राथमिकता: ${priorityFocus}`
      : `Hello Shivay Agency, I want a Free Digital Growth Audit for "${businessName || 'My Business'}" (${websiteOrSocial || 'Website / Social'}). Priority: ${priorityFocus}.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={auditGuide.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl my-auto max-h-[90vh] overflow-y-auto bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#333333] rounded-2xl shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#2A2A2A]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-neutral-200 dark:border-[#333333] bg-[#F5F5F5] shrink-0">
              <ResilientImage
                src={AGENCY_ASSETS.growthLogo}
                alt="Shivay Growth Studio Emblem"
                fallbackTitle="SHIVAY"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-600 dark:text-[#A3A3A3] truncate">
                {AGENCY_CONTACT.studioBrand}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold truncate">
                {auditGuide.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'hi' ? 'ऑडिट विंडो बंद करें' : 'Close Free Audit modal'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-neutral-600 dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#222222] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Audit Knowledge Breakdown + Request Form */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <p className="text-base sm:text-lg font-medium text-neutral-900 dark:text-[#F5F5F5]">
              {auditGuide.subtitle}
            </p>
            <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
              {auditGuide.intro}
            </p>
          </div>

          {/* 4-Pillar Audit Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {auditGuide.auditPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="p-5 rounded-xl bg-neutral-50 dark:bg-[#191919] border border-neutral-200 dark:border-[#2E2E2E] space-y-2"
              >
                <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#00E676]">
                  {pillar.index}
                </p>
                <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
                  {pillar.whatWeCheck}
                </p>
                <p className="pt-1 text-xs font-medium text-emerald-800 dark:text-[#00E676]">
                  → {pillar.clientBenefit}
                </p>
              </div>
            ))}
          </div>

          {/* Deliverables Checklist */}
          <div className="p-5 rounded-xl bg-neutral-100 dark:bg-[#161616] border border-neutral-200 dark:border-[#2E2E2E] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-700 dark:text-[#D4D4D4]">
              {language === 'hi' ? 'फ्री ऑडिट के साथ आपको क्या मिलेगा:' : 'What You Receive Free:'}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {auditGuide.deliverablesIncluded.map((item) => (
                <li
                  key={item}
                  className="text-xs sm:text-sm text-neutral-800 dark:text-[#D4D4D4] flex items-start gap-2"
                >
                  <span className="font-mono text-emerald-700 dark:text-[#00E676] shrink-0">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Request / WhatsApp Launch */}
          {submitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 dark:bg-[#0A0A0A] border border-emerald-600/40 dark:border-[#00E676]/50 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-700 dark:text-[#00E676] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {language === 'hi'
                      ? 'फ्री ऑडिट अनुरोध प्राप्त हो गया!'
                      : 'Free Growth Audit Request Logged'}
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-[#B8B8B8]">
                    {language === 'hi'
                      ? `धन्यवाद! "${businessName}" के लिए हमारी टीम 24 घंटे के भीतर ${contactDetail} पर आपकी पूरी 4-स्तरीय ऑडिट रिपोर्ट साझा करेगी। आप चाहें तो अभी सीधे WhatsApp पर भी चैट शुरू कर सकते हैं।`
                      : `Thank you! Our senior team will prepare your 4-pillar audit checklist for "${businessName}" and reach out to ${contactDetail} within 24 hours. You can also send this summary directly on WhatsApp below.`}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-[#262626] flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappAuditText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {language === 'hi' ? 'WhatsApp पर भेजें' : 'Send Brief via WhatsApp'}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigateTo({ page: 'services' });
                  }}
                  className="px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#454545] rounded-lg hover:border-[#00E676] transition-colors cursor-pointer"
                >
                  {ui.common.exploreAllServices}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-6 rounded-xl border border-neutral-200 dark:border-[#333333] bg-neutral-50 dark:bg-[#181818] space-y-4"
            >
              <h3 className="font-display text-lg font-bold">
                {language === 'hi'
                  ? 'अपना फ्री ऑडिट अभी प्राप्त करें'
                  : 'Request Your Free Growth Audit'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {language === 'hi' ? 'बिज़नेस या ब्रांड का नाम *' : 'Business or Brand Name *'}
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={language === 'hi' ? 'उदा. शर्मा इलेक्ट्रॉनिक्स' : 'e.g. Acme Retail'}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-lg focus:border-[#00E676] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {language === 'hi'
                      ? 'वेबसाइट / Instagram / Google लिंक'
                      : 'Website / Instagram / Google Link'}
                  </label>
                  <input
                    type="text"
                    value={websiteOrSocial}
                    onChange={(e) => setWebsiteOrSocial(e.target.value)}
                    placeholder="https://... or @handle"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-lg focus:border-[#00E676] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {language === 'hi'
                      ? 'WhatsApp नंबर या ईमेल *'
                      : 'WhatsApp Number or Email *'}
                  </label>
                  <input
                    type="text"
                    value={contactDetail}
                    onChange={(e) => setContactDetail(e.target.value)}
                    placeholder={language === 'hi' ? '+91 98... या ईमेल' : '+91... or you@company.com'}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-lg focus:border-[#00E676] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {language === 'hi' ? 'मुख्य फोकस क्षेत्र' : 'Primary Audit Focus'}
                  </label>
                  <select
                    value={priorityFocus}
                    onChange={(e) => setPriorityFocus(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-lg focus:border-[#00E676] focus:outline-none"
                  >
                    <option value="All 4 Pillars (Full Audit)">
                      {language === 'hi' ? 'सभी 4 स्तंभ (संपूर्ण ऑडिट)' : 'All 4 Pillars (Full Audit)'}
                    </option>
                    <option value="Social Media & Reels Growth">
                      {language === 'hi' ? 'सोशल मीडिया व रील्स ग्रोथ' : 'Social Media & Reels Growth'}
                    </option>
                    <option value="Website, E-Commerce & On-Page SEO">
                      {language === 'hi'
                        ? 'वेबसाइट, ई-कॉमर्स व ऑन-पेज SEO'
                        : 'Website, E-Commerce & On-Page SEO'}
                    </option>
                    <option value="WhatsApp Catalog & Google Business">
                      {language === 'hi'
                        ? 'WhatsApp कैटलॉग व Google बिज़नेस'
                        : 'WhatsApp Catalog & Google Business'}
                    </option>
                    <option value="Automation & Personal ChatBots">
                      {language === 'hi'
                        ? 'ऑटोमेशन व पर्सनल ChatBot'
                        : 'Automation & Personal ChatBots'}
                    </option>
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappAuditText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#454545] hover:border-[#00E676] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-[#00E676]" aria-hidden="true" />
                  {language === 'hi' ? 'सीधे WhatsApp पर पूछें' : 'Chat on WhatsApp'}
                </a>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {language === 'hi' ? 'फ्री ऑडिट सबमिट करें' : 'Submit Free Audit Request'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
