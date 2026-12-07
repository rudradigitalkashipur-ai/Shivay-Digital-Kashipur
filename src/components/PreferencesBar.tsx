import { Globe, Moon, Sun } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { getUiStrings } from '../data/uiStrings';

export function PreferencesBar() {
  const {
    language,
    languagePreference,
    detectedBrowserLanguage,
    setLanguagePreference,
    theme,
    toggleTheme,
  } = usePreferences();

  const ui = getUiStrings(language);

  return (
    <div className="bg-neutral-100 dark:bg-[#111111] border-b border-neutral-200 dark:border-[#222222] text-xs text-neutral-700 dark:text-[#B8B8B8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium text-neutral-600 dark:text-[#A3A3A3] truncate">
          {ui.preferences.studioLine}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Language Auto-Detect + Switcher */}
          <div
            role="group"
            aria-label={ui.preferences.languageLabel}
            className="inline-flex items-center gap-1 p-0.5 bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-[#2E2E2E] rounded-lg"
          >
            <Globe className="w-3.5 h-3.5 ml-1.5 mr-0.5 text-neutral-500 dark:text-[#A3A3A3]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLanguagePreference('auto')}
              aria-pressed={languagePreference === 'auto'}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                languagePreference === 'auto'
                  ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {ui.preferences.autoLabel} ({detectedBrowserLanguage === 'hi' ? 'हिं' : 'EN'})
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('en')}
              aria-pressed={languagePreference === 'en'}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                languagePreference === 'en'
                  ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguagePreference('hi')}
              aria-pressed={languagePreference === 'hi'}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                languagePreference === 'hi'
                  ? 'bg-[#00E676] text-[#0A0A0A] font-semibold'
                  : 'text-neutral-600 dark:text-[#B8B8B8] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5]'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Light / Dark Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white dark:bg-[#1A1A1A] text-neutral-800 dark:text-[#F5F5F5] border border-neutral-200 dark:border-[#2E2E2E] hover:border-[#00E676] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#00E676]" aria-hidden="true" />
                <span>{ui.preferences.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span>{ui.preferences.darkLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
