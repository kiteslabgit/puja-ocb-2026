import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'ocd-saraswati-puja-2026-lang';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'bn') return saved;
    } catch {
      // Ignore storage access errors in restricted environments
    }
    return 'en';
  });

  useLayoutEffect(() => {
    const isBn = lang === 'bn';
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.body.classList.toggle('font-bn', isBn);
    document.body.classList.toggle('font-en', !isBn);
    document.title = isBn
      ? 'বাণী অর্চনা ১৪৩২ | সরস্বতী পূজা ২০২৬ — অফিসার্স ক্লাব ঢাকা'
      : 'Saraswati Puja 2026 | Bani Archana 1432 — Officers Club Dhaka';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      isBn: lang === 'bn',
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'en' ? 'bn' : 'en')),
      t: (entry) => {
        if (entry == null) return '';
        if (typeof entry === 'string') return entry;
        return entry[lang] ?? entry.en ?? '';
      },
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
