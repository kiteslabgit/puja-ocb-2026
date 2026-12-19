import { useState } from 'react';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MANTRAS_CONTENT } from '../../data/siteContent';
import { SectionHeader } from '../common/LotusMotif';

const FONT_SCALES = [
  {
    id: 'sm',
    bnClass: 'text-lg sm:text-xl leading-[1.85]',
    enClass: 'text-sm sm:text-base leading-[1.8]',
  },
  {
    id: 'md',
    bnClass: 'text-xl sm:text-2xl leading-[1.85]',
    enClass: 'text-base sm:text-lg leading-[1.8]',
  },
  {
    id: 'lg',
    bnClass: 'text-2xl sm:text-[1.8rem] leading-[1.8]',
    enClass: 'text-lg sm:text-xl leading-[1.78]',
  },
];

export function MantrasSection() {
  const { t, isBn } = useLanguage();
  const [activeId, setActiveId] = useState(MANTRAS_CONTENT.items[0].id);
  const [viewAll, setViewAll] = useState(false);
  const [scaleIdx, setScaleIdx] = useState(1);
  const [showSimpleGuide, setShowSimpleGuide] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const visibleItems = viewAll
    ? MANTRAS_CONTENT.items
    : [MANTRAS_CONTENT.items.find((m) => m.id === activeId) || MANTRAS_CONTENT.items[0]];

  const handleCopy = async (mantra) => {
    const text = [
      t(mantra.tabLabel),
      '',
      ...mantra.sanskritBengaliLines,
      '',
      ...mantra.sanskritEnglishLines,
      '',
      t(mantra.meaning),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(mantra.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="mantras" className="relative py-20 sm:py-24 bg-crimson-mesh text-white overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(MANTRAS_CONTENT.eyebrow)}
          title={t(MANTRAS_CONTENT.title)}
          subtitle={t(MANTRAS_CONTENT.subtitle)}
          light
        />

        {/* Mantra Selector Tabs + View All Toggle */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {MANTRAS_CONTENT.items.map((item) => {
            const active = !viewAll && item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setViewAll(false);
                  setActiveId(item.id);
                }}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  active
                    ? 'bg-white text-red-700 border-white shadow-md'
                    : 'bg-red-800/65 text-white/90 border-white/25 hover:bg-red-800'
                }`}
              >
                {t(item.tabLabel)}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              viewAll
                ? 'bg-white text-red-700 border-white shadow-md'
                : 'bg-red-800/65 text-white/90 border-white/25 hover:bg-red-800'
            }`}
          >
            {isBn ? 'সকল মন্ত্র একসাথে' : 'View All Mantras'}
          </button>
        </div>

        {/* Functional Reading Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowSimpleGuide((v) => !v)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              showSimpleGuide
                ? 'bg-white text-red-700 border-white shadow-xs'
                : 'bg-red-800/60 text-white/95 border-white/25 hover:bg-red-800'
            }`}
          >
            {isBn ? 'সহজ উচ্চারণ সহায়িকা' : 'Plain Phonetic Guide'}
          </button>

          <div className="inline-flex items-center rounded-full bg-red-800/65 border border-white/25 p-1">
            <button
              type="button"
              onClick={() => setScaleIdx((i) => Math.max(0, i - 1))}
              disabled={scaleIdx === 0}
              aria-label={isBn ? 'অক্ষর ছোট করুন' : 'Decrease mantra font size'}
              className="cursor-pointer inline-flex h-7 w-7 aspect-square items-center justify-center rounded-full text-white hover:bg-white/15 active:scale-95 transition-all duration-200 disabled:opacity-35"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-bold text-white">
              {isBn ? 'অ' : 'Aa'}
            </span>
            <button
              type="button"
              onClick={() => setScaleIdx((i) => Math.min(FONT_SCALES.length - 1, i + 1))}
              disabled={scaleIdx === FONT_SCALES.length - 1}
              aria-label={isBn ? 'অক্ষর বড় করুন' : 'Increase mantra font size'}
              className="cursor-pointer inline-flex h-7 w-7 aspect-square items-center justify-center rounded-full text-white hover:bg-white/15 active:scale-95 transition-all duration-200 disabled:opacity-35"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mantra Sanctuary Cards */}
        <div className="mt-8 space-y-6">
          {visibleItems.map((mantra) => (
            <article
              key={mantra.id}
              className="rounded-[2rem] bg-white text-slate-900 shadow-2xl ring-1 ring-white/25 overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {t(mantra.tabLabel)}
                  </h3>
                  <p className="text-xs font-semibold text-red-700 mt-0.5">
                    {t(mantra.subtitle)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(mantra)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-red-700 border border-red-700/25 hover:bg-red-700 hover:text-white hover:border-red-700 active:scale-[0.98] transition-all duration-200 ease-out"
                >
                  {copiedId === mantra.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isBn ? 'কপি করুন' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Original Sanskrit displayed accurately in both Bengali script & Roman diacritics */}
              <div className="p-6 sm:p-9 bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Original Sanskrit in Bengali Script */}
                  <div className="rounded-2xl bg-red-50 p-6 ring-1 ring-red-700/15 flex flex-col justify-center text-center">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-red-700 mb-4">
                      {isBn ? 'মূল সংস্কৃত মন্ত্র · বাংলা লিপি' : 'Original Sanskrit · Bengali Script'}
                    </p>
                    <div
                      className={`font-bn font-bold text-slate-900 space-y-2 ${FONT_SCALES[scaleIdx].bnClass}`}
                    >
                      {mantra.sanskritBengaliLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  {/* Original Sanskrit in Standard Roman Diacritics */}
                  <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 flex flex-col justify-center text-center">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-red-700 mb-4">
                      {isBn ? 'মূল সংস্কৃত মন্ত্র · প্রমিত রোমান লিপি' : 'Original Sanskrit · Diacritical Roman'}
                    </p>
                    <div
                      className={`font-en font-semibold text-slate-900 space-y-2 ${FONT_SCALES[scaleIdx].enClass}`}
                    >
                      {mantra.sanskritEnglishLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {showSimpleGuide && (
                      <div className="mt-4 pt-4 border-t border-slate-200 font-en italic text-xs sm:text-sm text-slate-600 space-y-1">
                        {mantra.simplePronunciationLines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Devotional Meaning */}
                <div className="mt-6 rounded-2xl bg-slate-50 px-6 py-5 ring-1 ring-slate-200">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-700 mb-2">
                    {isBn ? 'ভাবার্থ' : 'Devotional Meaning'}
                  </p>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    {t(mantra.meaning)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
