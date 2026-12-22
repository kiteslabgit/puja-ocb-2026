import { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'ocd-saraswati-puja-2026-lang';

const NON_BREAKING_PHRASES = [
  [/শ্রীশ্রী সরস্বতী পূজা ২০২৬/g, 'শ্রীশ্রী\u00A0সরস্বতী\u00A0পূজা\u00A0২০২৬'],
  [/শ্রীশ্রী সরস্বতী পূজা/g, 'শ্রীশ্রী\u00A0সরস্বতী\u00A0পূজা'],
  [/সরস্বতী পূজা ২০২৬/g, 'সরস্বতী\u00A0পূজা\u00A0২০২৬'],
  [/বাণী অর্চনা ১৪৩২/g, 'বাণী\u00A0অর্চনা\u00A0১৪৩২'],
  [
    /পূজা উদযাপন উপকমিটি \(২০২৪ – ২০২৬\)/g,
    'পূজা\u00A0উদযাপন\u00A0উপকমিটি\u00A0(২০২৪\u00A0\u2060–\u2060\u00A0২০২৬)',
  ],
  [/পূজা উদযাপন উপকমিটি/g, 'পূজা\u00A0উদযাপন\u00A0উপকমিটি'],
  [/অফিসার্স ক্লাব ঢাকা/g, 'অফিসার্স\u00A0ক্লাব\u00A0ঢাকা'],
  [/Saraswati Puja 2026/g, 'Saraswati\u00A0Puja\u00A02026'],
  [/Saraswati Puja/g, 'Saraswati\u00A0Puja'],
  [/Bani Archana 1432/g, 'Bani\u00A0Archana\u00A01432'],
  [
    /Puja Udjapon Sub-Committee \(2024 – 2026\)/g,
    'Puja\u00A0Udjapon\u00A0Sub\u2011Committee\u00A0(2024\u00A0\u2060–\u2060\u00A02026)',
  ],
  [/Puja Udjapon Sub-Committee/g, 'Puja\u00A0Udjapon\u00A0Sub\u2011Committee'],
  [/Officers Club Dhaka/g, 'Officers\u00A0Club\u00A0Dhaka'],
];

const NOWRAP_SPLIT_REGEX =
  /(শ্রীশ্রী\u00A0সরস্বতী\u00A0পূজা\u00A0২০২৬|শ্রীশ্রী\u00A0সরস্বতী\u00A0পূজা(?:র)?|সরস্বতী\u00A0পূজা\u00A0২০২৬|বাণী\u00A0অর্চনা\u00A0১৪৩২|পূজা\u00A0উদযাপন\u00A0উপকমিটি\u00A0\(২০২৪\u00A0\u2060–\u2060\u00A0২০২৬\)|পূজা\u00A0উদযাপন\u00A0উপকমিটি(?:র)?|অফিসার্স\u00A0ক্লাব\u00A0ঢাকা(?:র|য়)?|Saraswati\u00A0Puja\u00A02026|Saraswati\u00A0Puja|Bani\u00A0Archana\u00A01432|Puja\u00A0Udjapon\u00A0Sub\u2011Committee\u00A0\(2024\u00A0\u2060–\u2060\u00A02026\)|Puja\u00A0Udjapon\u00A0Sub\u2011Committee|Officers\u00A0Club\u00A0Dhaka)/g;

function protectPhrases(value) {
  if (typeof value !== 'string') return value;
  let result = value;
  for (const [pattern, replacement] of NON_BREAKING_PHRASES) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

export function renderNoWrapText(value) {
  if (typeof value !== 'string') return value;
  const protectedStr = protectPhrases(value);
  const parts = protectedStr.split(NOWRAP_SPLIT_REGEX);
  if (parts.length === 1) return protectedStr;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <span key={idx} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}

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
        const resolved =
          typeof entry === 'string' ? entry : (entry[lang] ?? entry.en ?? '');
        if (Array.isArray(resolved)) return resolved.map(protectPhrases);
        return protectPhrases(resolved);
      },
      rt: (entry) => {
        if (entry == null) return '';
        const resolved =
          typeof entry === 'string' ? entry : (entry[lang] ?? entry.en ?? '');
        if (Array.isArray(resolved)) return resolved.map(renderNoWrapText);
        return renderNoWrapText(resolved);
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
