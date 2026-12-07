import { ArrowLeft } from 'lucide-react';
import { AGENCY_CONTACT, getLegalDocuments, type LegalDocument } from '../data/agencyData';
import { usePreferences } from '../context/PreferencesContext';
import { buildHashUrl, navigateTo } from '../types/routes';

interface LegalPageProps {
  docId: LegalDocument['id'];
}

const LEGAL_ORDER: LegalDocument['id'][] = ['privacy', 'terms', 'cookies', 'accessibility'];

export function LegalPage({ docId }: LegalPageProps) {
  const { language } = usePreferences();
  const legalDocs = getLegalDocuments(language);
  const activeDoc = legalDocs[docId] || legalDocs.privacy;

  return (
    <div className="bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#F5F5F5] transition-colors">
      <section className="bg-neutral-900 dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#0A0A0A] border-b border-neutral-800 dark:border-[#D4D4D4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-medium text-neutral-300 dark:text-[#525252]">
            {language === 'hi' ? 'कानूनी पेजेस' : 'Legal Pages'} · {AGENCY_CONTACT.fullName}
          </p>
          <h1
            className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {activeDoc.title}
          </h1>
          <p className="mt-3 text-sm text-neutral-300 dark:text-[#404040]">{activeDoc.updated}</p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Policy Directory Navigation */}
          <aside className="lg:col-span-4 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-2xl p-5 space-y-2">
            <p className="px-3 py-1 text-xs font-medium text-neutral-500 dark:text-[#A3A3A3]">
              {language === 'hi' ? 'कानूनी दस्तावेज़' : 'Legal Documents'}
            </p>
            <nav aria-label="Legal documents navigation" className="flex flex-col gap-1">
              {LEGAL_ORDER.map((id) => {
                const item = legalDocs[id];
                const active = id === activeDoc.id;
                return (
                  <a
                    key={id}
                    href={buildHashUrl({ page: 'legal', docId: id })}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      active
                        ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                        : 'text-neutral-700 dark:text-[#D4D4D4] hover:bg-neutral-200 dark:hover:bg-[#242424]'
                    }`}
                  >
                    {item.title}
                  </a>
                );
              })}
            </nav>

            <div className="pt-4 mt-4 border-t border-neutral-200 dark:border-[#2E2E2E]">
              <button
                type="button"
                onClick={() => navigateTo({ page: 'home' })}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-neutral-600 dark:text-[#A3A3A3] hover:text-emerald-700 dark:hover:text-[#00E676] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                {language === 'hi' ? 'होम पेज पर लौटें' : 'Return Home'}
              </button>
            </div>
          </aside>

          {/* Policy Document Body */}
          <article className="lg:col-span-8 bg-neutral-50 dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="pb-5 border-b border-neutral-200 dark:border-[#2E2E2E]">
              <p className="text-xs text-emerald-700 dark:text-[#00E676] font-mono">
                {activeDoc.updated}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold">{activeDoc.title}</h2>
            </div>

            <div className="space-y-4 max-w-[68ch] text-base text-neutral-700 dark:text-[#B8B8B8] leading-[1.7]">
              {activeDoc.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-[#2E2E2E] text-sm text-neutral-600 dark:text-[#A3A3A3]">
              {language === 'hi'
                ? 'इस नीति से जुड़े किसी प्रश्न के लिए संपर्क करें:'
                : 'Questions regarding this policy can be directed to'}{' '}
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="text-emerald-700 dark:text-[#00E676] hover:underline underline-offset-4"
              >
                {AGENCY_CONTACT.email}
              </a>{' '}
              · <span className="font-mono tabular-nums">{AGENCY_CONTACT.phone}</span>.
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
