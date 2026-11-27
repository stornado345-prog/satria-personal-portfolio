import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { en, Language, TranslationSchema } from './translations/en';
import { id } from './translations/id';

const STORAGE_KEY = 'satria_portfolio_lang';

const DICTIONARIES: Record<Language, TranslationSchema> = {
  en,
  id,
};

function isValidLanguage(value: string | null): value is Language {
  return value === 'en' || value === 'id';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  // 1. Respect explicit query parameter if present (?lang=id or ?lang=en)
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isValidLanguage(queryLang)) {
      window.localStorage.setItem(STORAGE_KEY, queryLang);
      return queryLang;
    }
  } catch {
    // ignore storage/URL errors
  }

  // 2. Respect saved user preference in localStorage
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguage(saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  // 3. First visit only: detect browser preference
  if (typeof navigator !== 'undefined' && navigator.language) {
    if (navigator.language.toLowerCase().startsWith('id')) {
      return 'id';
    }
  }

  // 4. Default fallback
  return 'en';
}

function updateSeoMetadata(lang: Language, t: TranslationSchema) {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = lang;
  document.title = t.seo.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMetaContent('meta[name="description"]', t.seo.description);
  setMetaContent('meta[property="og:title"]', t.seo.title);
  setMetaContent('meta[property="og:description"]', t.seo.description);
  setMetaContent('meta[name="twitter:title"]', t.seo.title);
  setMetaContent('meta[name="twitter:description"]', t.seo.description);
}

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationSchema;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore storage or history restrictions
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'id' : 'en');
  }, [language, setLanguage]);

  const t = DICTIONARIES[language];

  useEffect(() => {
    updateSeoMetadata(language, t);
  }, [language, t]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
