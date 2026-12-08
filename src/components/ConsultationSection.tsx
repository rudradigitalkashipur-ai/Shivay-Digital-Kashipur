import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONTACT, buildWhatsAppUrl, getServices } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { navigateTo } from '../types/routes';

interface ConsultationSectionProps {
  id?: string;
  preselectedServiceTitle?: string;
}

export function ConsultationSection({
  id = 'contact',
  preselectedServiceTitle,
}: ConsultationSectionProps) {
  const { language } = usePreferences();
  const services = getServices(language);
  const ui = getUiStrings(language);

  const generalStrategyLabel =
    language === 'hi' ? 'संपूर्ण डिजिटल ग्रोथ रणनीति' : 'General Growth Strategy';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedService, setSelectedService] = useState(
    preselectedServiceTitle || generalStrategyLabel
  );
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceTitle) {
      setSelectedService(preselectedServiceTitle);
    } else {
      setSelectedService(language === 'hi' ? 'संपूर्ण डिजिटल ग्रोथ रणनीति' : 'General Growth Strategy');
    }
  }, [preselectedServiceTitle, language]);

  const handleConsultationSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setFormError(
        language === 'hi'
          ? 'कृपया अपना पहला और अंतिम नाम दर्ज करें।'
          : 'Please enter both your first and last name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      setFormError(
        language === 'hi'
          ? 'कृपया एक वैध ईमेल पता दर्ज करें।'
          : 'Please enter a valid business email address.'
      );
      return;
    }
    if (!inquiryMessage.trim() || inquiryMessage.trim().length < 10) {
      setFormError(
        language === 'hi'
          ? 'कृपया अपनी आवश्यकता के बारे में कम से कम 10 अक्षरों का संक्षिप्त विवरण लिखें।'
          : 'Please include a brief note (at least 10 characters) on how we can help.'
      );
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const resetConsultationForm = () => {
    setFirstName('');
    setLastName('');
    setBusinessEmail('');
    setCompanyName('');
    setInquiryMessage('');
    setFormError(null);
    setFormSubmitted(false);
  };

  return (
    <section id={id} className="py-16 lg:py-24 bg-accent text-on-accent transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Copy & Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide opacity-80">
                {language === 'hi'
                  ? 'डिजिटल मार्केटिंग और लीड जनरेशन'
                  : 'Digital Marketing Lead Generation'}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {language === 'hi' ? 'अपना बिज़नेस आगे बढ़ाएं' : 'Scale Your Growth'}
              </h2>
              <p className="mt-4 text-sm sm:text-base opacity-85 leading-relaxed">
                {language === 'hi'
                  ? 'सोशल मीडिया, वेबसाइट, SEO, WhatsApp कैटलॉग और AI ChatBot ऑटोमेशन के माध्यम से हर दिन अधिक ग्राहक लीड प्राप्त करें।'
                  : 'Partner with Shivay Digital Marketing Agency for automated strategies, high-converting web apps, and measurable lead generation.'}
              </p>
            </div>

            <div className="pt-6 border-t border-current/25 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold">{AGENCY_CONTACT.fullName}</p>
                  <p className="opacity-90">{AGENCY_CONTACT.addressLine1}</p>
                  <p className="text-xs opacity-80">{AGENCY_CONTACT.addressLine2}</p>
                  <a
                    href={AGENCY_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold underline underline-offset-4 opacity-95 hover:opacity-100"
                  >
                    {language === 'hi'
                      ? 'Google Maps पर Yash Cloth House देखें'
                      : 'View Yash Cloth House on Google Maps'}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="font-medium hover:underline underline-offset-4"
                >
                  {AGENCY_CONTACT.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-mono tabular-nums font-medium">
                    <a
                      href={AGENCY_CONTACT.phoneHref}
                      className="hover:underline underline-offset-4"
                    >
                      {AGENCY_CONTACT.whatsappBusinessDisplay}
                    </a>{' '}
                    <span className="font-sans text-xs opacity-80">
                      ({language === 'hi' ? 'WhatsApp बिज़नेस' : 'WhatsApp Business'})
                    </span>
                  </p>
                  <p className="font-mono tabular-nums font-medium">
                    <a
                      href={AGENCY_CONTACT.secondaryPhoneHref}
                      className="hover:underline underline-offset-4"
                    >
                      {AGENCY_CONTACT.whatsappSecondaryDisplay}
                    </a>{' '}
                    <span className="font-sans text-xs opacity-80">(WhatsApp)</span>
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(ui.common.whatsappGreeting, AGENCY_CONTACT.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#1C1C1C] rounded-control transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {language === 'hi' ? 'WhatsApp बिज़नेस चैट' : 'WhatsApp Business'}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    ui.common.whatsappGreeting,
                    AGENCY_CONTACT.whatsappSecondaryNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-current/45 hover:border-current rounded-control transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {language === 'hi' ? 'WhatsApp चैट' : 'WhatsApp Direct'}
                </a>
              </div>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7">
            {formSubmitted ? (
              <div className="p-6 sm:p-8 rounded-card bg-[#0A0A0A] text-[#F5F5F5] border border-[#0A0A0A] space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-white shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                      {language === 'hi'
                        ? 'परामर्श अनुरोध प्राप्त हुआ!'
                        : 'Consultation Request Received'}
                    </h3>
                    <p className="mt-2 text-sm text-[#B8B8B8] leading-relaxed">
                      {language === 'hi'
                        ? `धन्यवाद, ${firstName}। हमारी टीम आपके "${selectedService}" अनुरोध की समीक्षा करेगी और 24 घंटे में ${businessEmail} पर उत्तर देगी।`
                        : `Thank you, ${firstName}. A senior strategist at ${AGENCY_CONTACT.fullName} will review your ${selectedService} inquiry and reply to ${businessEmail}.`}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2E2E2E] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={resetConsultationForm}
                    className="px-4 py-2 text-sm font-medium text-[#D4D4D4] hover:text-[#F5F5F5] hover:bg-[#161616] rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {language === 'hi' ? 'एक और पूछताछ भेजें' : 'Send Another Inquiry'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo({ page: 'services' })}
                    className="px-4 py-2 text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hover rounded-control transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {ui.common.exploreAllServices}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConsultationSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-first-name`} className="block text-sm font-semibold mb-1.5">
                      {language === 'hi' ? 'पहला नाम *' : 'First Name *'}
                    </label>
                    <input
                      id={`${id}-first-name`}
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={language === 'hi' ? 'पहला नाम' : 'First Name'}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control placeholder:text-current/60 focus:border-current focus:bg-black/5 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor={`${id}-last-name`} className="block text-sm font-semibold mb-1.5">
                      {language === 'hi' ? 'अंतिम नाम *' : 'Last Name *'}
                    </label>
                    <input
                      id={`${id}-last-name`}
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder={language === 'hi' ? 'अंतिम नाम' : 'Last Name'}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control placeholder:text-current/60 focus:border-current focus:bg-black/5 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-email`} className="block text-sm font-semibold mb-1.5">
                      {language === 'hi' ? 'ईमेल पता *' : 'Business Email *'}
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control placeholder:text-current/60 focus:border-current focus:bg-black/5 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor={`${id}-company`} className="block text-sm font-semibold mb-1.5">
                      {language === 'hi' ? 'कंपनी / व्यवसाय नाम' : 'Company Name'}
                    </label>
                    <input
                      id={`${id}-company`}
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={language === 'hi' ? 'व्यवसाय का नाम' : 'Company Name'}
                      className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control placeholder:text-current/60 focus:border-current focus:bg-black/5 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${id}-service`} className="block text-sm font-semibold mb-1.5">
                    {language === 'hi' ? 'सेवा चुनें' : 'Service Interest'}
                  </label>
                  <select
                    id={`${id}-service`}
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control focus:border-current focus:bg-black/5 focus:outline-none"
                  >
                    <option value={generalStrategyLabel} className="text-[#0A0A0A]">
                      {generalStrategyLabel}
                    </option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title} className="text-[#0A0A0A]">
                        {service.index}. {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={`${id}-message`} className="block text-sm font-semibold mb-1.5">
                    {language === 'hi' ? 'हम आपकी क्या मदद कर सकते हैं?' : 'How can we help you?'}
                  </label>
                  <textarea
                    id={`${id}-message`}
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder={
                      language === 'hi'
                        ? 'अपने लक्ष्य, वेबसाइट या ऑटोमेशन आवश्यकता का संक्षिप्त विवरण लिखें...'
                        : 'Describe your growth targets, timeline, or automation requirements...'
                    }
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-transparent border border-current/55 rounded-control placeholder:text-current/60 focus:border-current focus:bg-black/5 focus:outline-none resize-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-[#F5F5F5] bg-[#0A0A0A] px-3.5 py-2.5 rounded-control"
                  >
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs font-medium opacity-80">
                    {language === 'hi'
                      ? '1 कार्यदिवस के भीतर सीधा उत्तर।'
                      : 'Direct response within 1 business day.'}
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0A0A0A] hover:bg-[#1C1C1C] rounded-control transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {ui.common.requestConsultation}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
