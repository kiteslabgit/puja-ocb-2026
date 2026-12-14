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
    <section id="mantras" className="relative py-20 sm:py-24 bg-navy-mesh text-white overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-lotus-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-navy-600/30 blur-3xl" />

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
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-lotus-500 text-white shadow-[0_8px_24px_rgba(223,86,140,0.45)]'
                    : 'bg-white/10 text-navy-100 hover:bg-white/18 ring-1 ring-white/15'
                }`}
              >
                {t(item.tabLabel)}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              viewAll
                ? 'bg-white text-navy-900 shadow-md'
                : 'bg-white/10 text-lotus-200 hover:bg-white/18 ring-1 ring-lotus-300/35'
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
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ring-1 ${
              showSimpleGuide
                ? 'bg-lotus-500 text-white ring-lotus-400'
                : 'bg-white/10 text-white/90 ring-white/20 hover:bg-white/20'
            }`}
          >
            {isBn ? 'সহজ উচ্চারণ সহায়িকা' : 'Plain Phonetic Guide'}
          </button>

          <div className="inline-flex items-center rounded-full bg-white/12 ring-1 ring-white/20 p-0.5">
            <button
              type="button"
              onClick={() => setScaleIdx((i) => Math.max(0, i - 1))}
              disabled={scaleIdx === 0}
              aria-label={isBn ? 'অক্ষর ছোট করুন' : 'Decrease mantra font size'}
              className="cursor-pointer rounded-full p-1.5 text-white hover:bg-white/15 disabled:opacity-35"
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
              className="cursor-pointer rounded-full p-1.5 text-white hover:bg-white/15 disabled:opacity-35"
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
              className="rounded-[2rem] bg-white text-navy-900 shadow-2xl ring-1 ring-white/25 overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-900/10 bg-navy-50/70 px-6 py-4">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    {t(mantra.tabLabel)}
                  </h3>
                  <p className="text-xs font-semibold text-lotus-700 mt-0.5">
                    {t(mantra.subtitle)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(mantra)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy-900 ring-1 ring-navy-900/15 hover:bg-lotus-500 hover:text-white hover:ring-lotus-500 transition-colors"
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
              <div className="p-6 sm:p-9 bg-gradient-to-b from-white via-lotus-50/20 to-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Original Sanskrit in Bengali Script */}
                  <div className="rounded-2xl bg-lotus-50/55 p-6 ring-1 ring-lotus-200/80 flex flex-col justify-center text-center">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lotus-700 mb-4">
                      {isBn ? 'মূল সংস্কৃত মন্ত্র · বাংলা লিপি' : 'Original Sanskrit · Bengali Script'}
                    </p>
                    <div
                      className={`font-bn font-bold text-navy-950 space-y-2 ${FONT_SCALES[scaleIdx].bnClass}`}
                    >
                      {mantra.sanskritBengaliLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  {/* Original Sanskrit in Standard Roman Diacritics */}
                  <div className="rounded-2xl bg-navy-50/75 p-6 ring-1 ring-navy-900/10 flex flex-col justify-center text-center">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-navy-700 mb-4">
                      {isBn ? 'মূল সংস্কৃত মন্ত্র · প্রমিত রোমান লিপি' : 'Original Sanskrit · Diacritical Roman'}
                    </p>
                    <div
                      className={`font-en font-semibold text-navy-900 space-y-2 ${FONT_SCALES[scaleIdx].enClass}`}
                    >
                      {mantra.sanskritEnglishLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {showSimpleGuide && (
                      <div className="mt-4 pt-4 border-t border-navy-900/10 font-en italic text-xs sm:text-sm text-slate-600 space-y-1">
                        {mantra.simplePronunciationLines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Devotional Meaning */}
                <div className="mt-6 rounded-2xl bg-navy-50/60 px-6 py-5 ring-1 ring-navy-900/8">
                  <p className="text-xs font-bold uppercase tracking-wider text-lotus-700 mb-2">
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
