import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Headset,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { AGENCY_CONTACT, buildWhatsAppUrl, getServices } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';

interface LiveAdvisorModalProps {
  open: boolean;
  onClose: () => void;
}

type AdvisorTab = 'connect' | 'callback';

export function LiveAdvisorModal({ open, onClose }: LiveAdvisorModalProps) {
  const { language } = usePreferences();
  const ui = getUiStrings(language);
  const services = getServices(language);

  const [activeTab, setActiveTab] = useState<AdvisorTab>('connect');
  const [selectedTopic, setSelectedTopic] = useState(ui.liveAdvisor.generalTopic);
  const [visitorNote, setVisitorNote] = useState('');

  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSlot, setCallbackSlot] = useState(
    language === 'hi' ? 'अभी तुरंत (15 मिनट के भीतर)' : 'Right now (within 15 minutes)'
  );
  const [callbackError, setCallbackError] = useState<string | null>(null);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTopic(ui.liveAdvisor.generalTopic);
    setCallbackSlot(
      language === 'hi' ? 'अभी तुरंत (15 मिनट के भीतर)' : 'Right now (within 15 minutes)'
    );
  }, [language, ui.liveAdvisor.generalTopic]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const liveChatPrefill =
    language === 'hi'
      ? `नमस्ते ${AGENCY_CONTACT.contactPerson} (${AGENCY_CONTACT.fullName}), मुझे "${selectedTopic}" के विषय में लाइव एडवाइजर से बात करनी है।${
          visitorNote.trim() ? ` विवरण: ${visitorNote.trim()}` : ''
        }`
      : `Hello ${AGENCY_CONTACT.contactPerson} (${AGENCY_CONTACT.fullName}), I would like to talk to a live advisor regarding "${selectedTopic}".${
          visitorNote.trim() ? ` Note: ${visitorNote.trim()}` : ''
        }`;

  const callbackPrefill =
    language === 'hi'
      ? `नमस्ते ${AGENCY_CONTACT.contactPerson}, कृपया मुझे कॉलबैक करें। नाम: ${callbackName.trim()}, नंबर: ${callbackPhone.trim()}, समय: ${callbackSlot}, विषय: ${selectedTopic}।`
      : `Hello ${AGENCY_CONTACT.contactPerson}, please arrange a live advisor callback. Name: ${callbackName.trim()}, Phone: ${callbackPhone.trim()}, Preferred window: ${callbackSlot}, Topic: ${selectedTopic}.`;

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!callbackName.trim()) {
      setCallbackError(
        language === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your name.'
      );
      return;
    }
    const digitsCount = callbackPhone.replace(/\D/g, '').length;
    if (digitsCount < 7) {
      setCallbackError(
        language === 'hi'
          ? 'कृपया कम से कम 7 अंकों का वैध फ़ोन या WhatsApp नंबर दर्ज करें।'
          : 'Please enter a valid phone or WhatsApp number (at least 7 digits).'
      );
      return;
    }
    setCallbackError(null);
    setCallbackSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.liveAdvisor.modalTitle}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl my-auto max-h-[90vh] overflow-y-auto bg-white dark:bg-[#121212] text-[#0A0A0A] dark:text-[#F5F5F5] border border-neutral-300 dark:border-[#333333] rounded-card shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#121212]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#2A2A2A]">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-control bg-accent text-on-accent flex items-center justify-center shrink-0">
              <Headset className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold leading-snug truncate">
                {ui.liveAdvisor.modalTitle}
              </h2>
              <p className="text-xs text-neutral-600 dark:text-[#B8B8B8] truncate">
                {ui.liveAdvisor.advisorName} · {AGENCY_CONTACT.fullName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'hi' ? 'एडवाइजर विंडो बंद करें' : 'Close Live Advisor'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-control text-neutral-600 dark:text-[#A3A3A3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#222222] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Office Hours & Location Meta (Zero-Pill) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-600 dark:text-[#A3A3A3]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent-ink shrink-0" aria-hidden="true" />
              {ui.liveAdvisor.officeHours}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent-ink shrink-0" aria-hidden="true" />
              {AGENCY_CONTACT.careOf}, Kashipur
            </span>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label={ui.liveAdvisor.modalTitle}
            className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 dark:bg-[#1A1A1A] border border-neutral-200 dark:border-[#2E2E2E] rounded-control"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'connect'}
              onClick={() => setActiveTab('connect')}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-control transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'connect'
                  ? 'bg-accent text-on-accent font-semibold'
                  : 'text-neutral-700 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {ui.liveAdvisor.tabConnect}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'callback'}
              onClick={() => setActiveTab('callback')}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-control transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'callback'
                  ? 'bg-accent text-on-accent font-semibold'
                  : 'text-neutral-700 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {ui.liveAdvisor.tabCallback}
            </button>
          </div>

          {activeTab === 'connect' ? (
            <div className="space-y-5">
              {/* Shared Topic Selector */}
              <div className="space-y-3">
                <div>
                  <label htmlFor="advisor-topic" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.topicLabel}
                  </label>
                  <select
                    id="advisor-topic"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                  >
                    <option value={ui.liveAdvisor.generalTopic}>
                      {ui.liveAdvisor.generalTopic}
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.index}. {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="advisor-note" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.noteLabel}
                  </label>
                  <textarea
                    id="advisor-note"
                    rows={2}
                    value={visitorNote}
                    onChange={(e) => setVisitorNote(e.target.value)}
                    placeholder={ui.liveAdvisor.notePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Live WhatsApp Actions */}
              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(liveChatPrefill, AGENCY_CONTACT.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{ui.liveAdvisor.waBusinessCta}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums opacity-90">
                    {AGENCY_CONTACT.whatsappBusinessDisplay}
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl(liveChatPrefill, AGENCY_CONTACT.whatsappSecondaryNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] bg-neutral-100 dark:bg-[#1A1A1A] border border-neutral-300 dark:border-[#333333] hover:border-accent rounded-control transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-accent-ink shrink-0" aria-hidden="true" />
                    <span>{ui.liveAdvisor.waDirectCta}</span>
                  </span>
                  <span className="font-mono text-xs tabular-nums text-neutral-600 dark:text-[#B8B8B8]">
                    {AGENCY_CONTACT.whatsappSecondaryDisplay}
                  </span>
                </a>
              </div>

              {/* Direct Voice Call Channels */}
              <div className="pt-4 border-t border-neutral-200 dark:border-[#262626] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 p-3 rounded-control border border-neutral-200 dark:border-[#2E2E2E] hover:border-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-ink shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500 dark:text-[#A3A3A3] truncate">
                      {ui.liveAdvisor.callBusinessLabel}
                    </p>
                    <p className="text-sm font-mono font-semibold tabular-nums">
                      {AGENCY_CONTACT.whatsappBusinessDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={AGENCY_CONTACT.secondaryPhoneHref}
                  className="flex items-center gap-2.5 p-3 rounded-control border border-neutral-200 dark:border-[#2E2E2E] hover:border-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-ink shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500 dark:text-[#A3A3A3] truncate">
                      {ui.liveAdvisor.callDirectLabel}
                    </p>
                    <p className="text-sm font-mono font-semibold tabular-nums">
                      {AGENCY_CONTACT.whatsappSecondaryDisplay}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          ) : callbackSubmitted ? (
            <div className="p-5 rounded-card bg-accent-tint border border-accent-line space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold">
                    {ui.liveAdvisor.callbackSuccessTitle}
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-[#B8B8B8] leading-relaxed">
                    {ui.liveAdvisor.callbackSuccessBody}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-neutral-600 dark:text-[#A3A3A3] pt-1">
                    {callbackName} · {callbackPhone} · {callbackSlot}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-neutral-200 dark:border-[#262626]">
                <a
                  href={buildWhatsAppUrl(callbackPrefill, AGENCY_CONTACT.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {ui.liveAdvisor.sendOnWaBtn}
                </a>
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-300 dark:border-[#454545] hover:border-accent rounded-control transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-accent-ink" aria-hidden="true" />
                  {AGENCY_CONTACT.whatsappBusinessDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setCallbackName('');
                    setCallbackPhone('');
                    setCallbackSubmitted(false);
                    setCallbackError(null);
                  }}
                  className="px-3 py-2 text-xs font-medium text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] cursor-pointer"
                >
                  {ui.liveAdvisor.anotherCallbackBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCallbackSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="advisor-cb-name" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.callbackNameLabel}
                  </label>
                  <input
                    id="advisor-cb-name"
                    type="text"
                    value={callbackName}
                    onChange={(e) => setCallbackName(e.target.value)}
                    placeholder={language === 'hi' ? 'आपका नाम' : 'Full Name'}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="advisor-cb-phone" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.callbackPhoneLabel}
                  </label>
                  <input
                    id="advisor-cb-phone"
                    type="tel"
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="advisor-cb-slot" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.callbackSlotLabel}
                  </label>
                  <select
                    id="advisor-cb-slot"
                    value={callbackSlot}
                    onChange={(e) => setCallbackSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                  >
                    <option
                      value={
                        language === 'hi'
                          ? 'अभी तुरंत (15 मिनट के भीतर)'
                          : 'Right now (within 15 minutes)'
                      }
                    >
                      {language === 'hi'
                        ? 'अभी तुरंत (15 मिनट के भीतर)'
                        : 'Right now (within 15 minutes)'}
                    </option>
                    <option
                      value={
                        language === 'hi'
                          ? 'आज · दोपहर 2:00 – शाम 5:00 IST'
                          : 'Today · 2:00 PM – 5:00 PM IST'
                      }
                    >
                      {language === 'hi'
                        ? 'आज · दोपहर 2:00 – शाम 5:00 IST'
                        : 'Today · 2:00 PM – 5:00 PM IST'}
                    </option>
                    <option
                      value={
                        language === 'hi'
                          ? 'कल · सुबह 10:30 – दोपहर 1:00 IST'
                          : 'Tomorrow · 10:30 AM – 1:00 PM IST'
                      }
                    >
                      {language === 'hi'
                        ? 'कल · सुबह 10:30 – दोपहर 1:00 IST'
                        : 'Tomorrow · 10:30 AM – 1:00 PM IST'}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="advisor-cb-topic" className="block text-xs font-semibold mb-1.5">
                    {ui.liveAdvisor.topicLabel}
                  </label>
                  <select
                    id="advisor-cb-topic"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0A0A0A] border border-neutral-300 dark:border-[#3A3A3A] rounded-control focus:border-accent focus:outline-none"
                  >
                    <option value={ui.liveAdvisor.generalTopic}>
                      {ui.liveAdvisor.generalTopic}
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.index}. {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {callbackError && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {callbackError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {ui.liveAdvisor.callbackSubmit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
