import { AGENCY_ASSETS, AGENCY_CONTACT, buildWhatsAppUrl, getLegalDocuments } from '../data/agencyData';
import { getUiStrings } from '../data/uiStrings';
import { usePreferences } from '../context/PreferencesContext';
import { buildHashUrl } from '../types/routes';
import { ShivayLogo } from './ShivayLogo';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  const { language } = usePreferences();
  const ui = getUiStrings(language);
  const legalDocs = getLegalDocuments(language);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-neutral-100 dark:bg-[#0A0A0A] text-neutral-600 dark:text-[#A3A3A3] border-t border-neutral-200 dark:border-[#262626] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-neutral-200 dark:border-[#1E1E1E]">
          <div className="md:col-span-4 space-y-4">
            <a
              href={buildHashUrl({ page: 'home' })}
              onClick={scrollToTop}
              className="inline-block"
              aria-label="Shivay Digital Marketing Agency Home"
            >
              <ShivayLogo className="h-6 w-auto" />
            </a>
            <div className="flex items-center gap-3.5 pt-1">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-neutral-300 dark:border-[#333333] bg-[#F5F5F5] shrink-0">
                <ResilientImage
                  src={AGENCY_ASSETS.growthLogo}
                  alt="SHIVAY GROWTH STUDIO emblem"
                  fallbackTitle="SHIVAY"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm text-[#0A0A0A] dark:text-[#F5F5F5] font-semibold">
                  {AGENCY_CONTACT.studioBrand}
                </p>
                <p className="text-xs text-neutral-600 dark:text-[#A3A3A3]">{ui.footer.tagline}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {ui.footer.contactHeading}
            </p>
            <p className="text-neutral-700 dark:text-[#B8B8B8]">{AGENCY_CONTACT.addressLine1}</p>
            <p className="text-neutral-700 dark:text-[#B8B8B8]">{AGENCY_CONTACT.addressLine2}</p>
            <p className="text-xs text-neutral-500 dark:text-[#A3A3A3]">
              {AGENCY_CONTACT.regionalOrigin}
            </p>
            <p className="pt-1">
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4"
              >
                {AGENCY_CONTACT.email}
              </a>
            </p>
            <p className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+15550123456"
                className="font-mono tabular-nums hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors"
              >
                {AGENCY_CONTACT.phone}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={buildWhatsAppUrl(ui.common.whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 dark:text-[#00E676] font-medium hover:underline underline-offset-4"
              >
                WhatsApp
              </a>
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {ui.footer.pagesHeading}
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href={buildHashUrl({ page: 'home' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.home}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'services' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.services}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'portfolio' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.portfolio}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'gallery' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.gallery}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'about' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.about}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'blog' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.blog}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl({ page: 'contact' })}
                  onClick={scrollToTop}
                  className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                >
                  {ui.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0A0A0A] dark:text-[#F5F5F5]">
              {ui.footer.legalHeading}
            </p>
            <ul className="space-y-2">
              {(Object.keys(legalDocs) as Array<keyof typeof legalDocs>).map((docId) => (
                <li key={docId}>
                  <a
                    href={buildHashUrl({ page: 'legal', docId })}
                    onClick={scrollToTop}
                    className="hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors"
                  >
                    {legalDocs[docId].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-[#737373]">
          <p>{ui.footer.rights}</p>
          <p>
            {AGENCY_CONTACT.email} · {AGENCY_CONTACT.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
