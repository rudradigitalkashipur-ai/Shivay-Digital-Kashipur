import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'en' | 'hi';
export type LanguagePreference = 'auto' | Language;
export type ThemeMode = 'dark' | 'light';
export type DesignTemplate = 'growth' | 'editorial' | 'swiss';

interface PreferencesContextValue {
  language: Language;
  languagePreference: LanguagePreference;
  detectedBrowserLanguage: Language;
  setLanguagePreference: (pref: LanguagePreference) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  designTemplate: DesignTemplate;
  setDesignTemplate: (template: DesignTemplate) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const LANG_STORAGE_KEY = 'shivay_lang_pref';
const THEME_STORAGE_KEY = 'shivay_theme_mode';
const TEMPLATE_STORAGE_KEY = 'shivay_design_template';

function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') return 'en';
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
  for (const locale of candidates) {
    if (locale.toLowerCase().startsWith('hi')) {
      return 'hi';
    }
  }
  return 'en';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [detectedBrowserLanguage] = useState<Language>(() => detectBrowserLanguage());

  const [languagePreference, setLanguagePreferenceState] = useState<LanguagePreference>(() => {
    if (typeof window === 'undefined') return 'auto';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'auto') return saved;
    return 'auto';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const [designTemplate, setDesignTemplateState] = useState<DesignTemplate>(() => {
    if (typeof window === 'undefined') return 'growth';
    const saved = window.localStorage.getItem(TEMPLATE_STORAGE_KEY);
    if (saved === 'growth' || saved === 'editorial' || saved === 'swiss') return saved;
    return 'growth';
  });

  const language: Language =
    languagePreference === 'auto' ? detectedBrowserLanguage : languagePreference;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors in restricted iframes
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.template = designTemplate;
    try {
      window.localStorage.setItem(TEMPLATE_STORAGE_KEY, designTemplate);
    } catch {
      // ignore storage errors in restricted iframes
    }
  }, [designTemplate]);

  const setLanguagePreference = (pref: LanguagePreference) => {
    setLanguagePreferenceState(pref);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, pref);
    } catch {
      // ignore storage errors
    }
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setDesignTemplate = (template: DesignTemplate) => {
    setDesignTemplateState(template);
  };

  return (
    <PreferencesContext.Provider
      value={{
        language,
        languagePreference,
        detectedBrowserLanguage,
        setLanguagePreference,
        theme,
        toggleTheme,
        setTheme,
        designTemplate,
        setDesignTemplate,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return ctx;
}
