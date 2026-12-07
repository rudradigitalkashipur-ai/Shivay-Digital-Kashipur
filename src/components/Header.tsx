import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ShivayLogo } from './ShivayLogo';
import { type AppRoute, buildHashUrl, navigateTo } from '../types/routes';
import { usePreferences } from '../context/PreferencesContext';
import { getUiStrings } from '../data/uiStrings';

interface HeaderProps {
  currentRoute: AppRoute;
}

export function Header({ currentRoute }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, languagePreference, setLanguagePreference, theme, toggleTheme } =
    usePreferences();
  const ui = getUiStrings(language);

  const navItems: { label: string; route: AppRoute; matches: AppRoute['page'][] }[] = [
    { label: ui.nav.services, route: { page: 'services' }, matches: ['services'] },
    { label: ui.nav.portfolio, route: { page: 'portfolio' }, matches: ['portfolio', 'project'] },
    { label: ui.nav.gallery, route: { page: 'gallery' }, matches: ['gallery'] },
    { label: ui.nav.about, route: { page: 'about' }, matches: ['about', 'blog', 'post'] },
    { label: ui.nav.contact, route: { page: 'contact' }, matches: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-[#262626] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href={buildHashUrl({ page: 'home' })}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Shivay Digital Marketing Agency Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E676] rounded-sm"
        >
          <ShivayLogo className="h-6 sm:h-7 w-auto" />
        </a>

        {/* Zone 2: 5 single-line text nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = item.matches.includes(currentRoute.page);
            return (
              <a
                key={item.route.page}
                href={buildHashUrl(item.route)}
                aria-current={active ? 'page' : undefined}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 underline-offset-4 ${
                  active
                    ? 'text-[#0A0A0A] dark:text-[#F5F5F5] underline decoration-2 decoration-[#00E676]'
                    : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:underline decoration-[#00E676]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo({ page: 'contact' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ui.nav.getStarted}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#161616] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 dark:border-[#262626] bg-white dark:bg-[#0A0A0A] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href={buildHashUrl({ page: 'home' })}
              onClick={() => {
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-3 text-base font-medium rounded-lg ${
                currentRoute.page === 'home'
                  ? 'bg-neutral-100 dark:bg-[#161616] text-emerald-700 dark:text-[#00E676]'
                  : 'text-neutral-700 dark:text-[#D4D4D4] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#161616]'
              }`}
            >
              {ui.nav.home}
            </a>
            {navItems.map((item) => {
              const active = item.matches.includes(currentRoute.page);
              return (
                <a
                  key={item.route.page}
                  href={buildHashUrl(item.route)}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    setMobileOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-3 text-base font-medium rounded-lg ${
                    active
                      ? 'bg-neutral-100 dark:bg-[#161616] text-emerald-700 dark:text-[#00E676]'
                      : 'text-neutral-700 dark:text-[#D4D4D4] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-[#161616]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Mobile Language & Theme Controls */}
            <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-[#262626] flex items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-1 bg-neutral-100 dark:bg-[#161616] p-1 rounded-lg">
                {(['auto', 'en', 'hi'] as const).map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setLanguagePreference(pref)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      languagePreference === pref
                        ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                        : 'text-neutral-600 dark:text-[#B8B8B8]'
                    }`}
                  >
                    {pref === 'auto' ? ui.preferences.autoLabel : pref === 'en' ? 'EN' : 'हिंदी'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-neutral-100 dark:bg-[#161616] text-[#0A0A0A] dark:text-[#F5F5F5] rounded-lg cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#00E676]" aria-hidden="true" />
                    <span>{ui.preferences.lightLabel}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>{ui.preferences.darkLabel}</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigateTo({ page: 'contact' });
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold text-[#0A0A0A] bg-[#00E676] hover:bg-[#02D87B] rounded-lg transition-colors cursor-pointer"
            >
              {ui.nav.getStarted}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
