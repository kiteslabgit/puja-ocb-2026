import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PUBLICATIONS, PUBLICATIONS_META } from '../../data/publicationsData';
import { formatDigits } from '../../utils/format';
import { SectionHeader } from '../common/LotusMotif';

export function PublicationsSection() {
  const { lang, t, isBn } = useLanguage();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [readingPub, setReadingPub] = useState(null);
  const [pageIdx, setPageIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (category !== 'all' && pub.category !== category) return false;
      if (!q) return true;
      const haystack = [
        pub.title.en,
        pub.title.bn,
        pub.subtitle.en,
        pub.subtitle.bn,
        pub.yearLabel.en,
        pub.yearLabel.bn,
        pub.synopsis.en,
        pub.synopsis.bn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  useEffect(() => {
    if (!readingPub) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setReadingPub(null);
      if (e.key === 'ArrowRight') {
        setPageIdx((i) => Math.min(readingPub.readerPages.length - 1, i + 1));
      }
      if (e.key === 'ArrowLeft') {
        setPageIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingPub]);

  const openReader = (pub) => {
    setReadingPub(pub);
    setPageIdx(0);
  };

  return (
    <section id="publications" className="relative py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(PUBLICATIONS_META.eyebrow)}
          title={t(PUBLICATIONS_META.title)}
          subtitle={t(PUBLICATIONS_META.subtitle)}
        />

        {/* Browse Controls: Category Tabs + Search Input */}
        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-white p-3.5 sm:p-4 shadow-xs border border-slate-200">
          <div className="flex flex-wrap gap-2">
            {PUBLICATIONS_META.categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                    active
                      ? 'bg-red-700 text-white border-red-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          <div className="relative md:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(PUBLICATIONS_META.searchPlaceholder)}
              aria-label={t(PUBLICATIONS_META.searchPlaceholder)}
              className="w-full rounded-full bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20 transition-all"
            />
          </div>
        </div>

        {/* Publications Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center ring-1 ring-slate-200">
            <p className="text-base font-semibold text-slate-900">
              {isBn
                ? 'আপনার অনুসন্ধানের সাথে কোনো স্মরণিকা মেলেনি।'
                : 'No souvenir editions matched your search.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-4 cursor-pointer rounded-full bg-red-700 px-5 py-2 text-xs font-bold text-white hover:bg-red-800 transition-colors"
            >
              {isBn ? 'সকল প্রকাশনা দেখুন' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((pub) => (
              <article
                key={pub.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-slate-200 hover:shadow-lg hover:ring-red-700/30 transition-all"
              >
                {/* Clean Editorial Book Cover */}
                <div
                  className={`relative h-56 bg-gradient-to-br ${pub.coverPalette.bg} p-6 text-white flex flex-col justify-between overflow-hidden`}
                >
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 via-white/10 to-transparent" />

                  <div className="relative flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                    <span className="text-red-100">{t(pub.issueTag)}</span>
                    <span className="text-white/90">{t(pub.coverSeal)}</span>
                  </div>

                  <div className="relative my-auto py-2">
                    <h3
                      className={`text-2xl font-bold tracking-tight text-white ${
                        isBn ? 'leading-[1.32]' : 'leading-tight'
                      }`}
                    >
                      {t(pub.title)}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-white/85 line-clamp-2">
                      {t(pub.subtitle)}
                    </p>
                  </div>

                  <div className="relative flex items-center justify-between text-[11px] font-semibold text-white/80 border-t border-white/15 pt-2.5">
                    <span>{t(pub.yearLabel)}</span>
                    <span>{t(pub.pagesLabel)}</span>
                  </div>
                </div>

                {/* Card Details & Actions */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-red-700">{t(pub.editor)}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
                    {t(pub.synopsis)}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={() => openReader(pub)}
                      className="cursor-pointer inline-flex items-center justify-center rounded-full bg-red-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-red-800 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40"
                    >
                      {isBn ? 'অনলাইনে পড়ুন' : 'Read Online'}
                    </button>
                    <a
                      href={pub.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-50 hover:border-red-700/40 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>{isBn ? 'পিডিএফ' : 'Download PDF'}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Online Souvenir Reader Modal */}
      {readingPub && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(readingPub.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setReadingPub(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reader Header */}
            <div className="flex items-center justify-between gap-4 bg-red-700 px-6 py-4 text-white">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold truncate">
                  {t(readingPub.title)}
                </h3>
                <p className="text-xs text-red-100 truncate">
                  {t(readingPub.subtitle)} · {t(readingPub.yearLabel)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={readingPub.pdfUrl}
                  download
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isBn ? 'পিডিএফ ডাউনলোড' : 'Download PDF'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setReadingPub(null)}
                  aria-label={isBn ? 'বন্ধ করুন' : 'Close souvenir reader'}
                  className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-red-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chapter Navigation Strip */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-2.5">
              {readingPub.readerPages.map((pg, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  className={`cursor-pointer shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    pageIdx === idx
                      ? 'bg-red-700 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-red-50 hover:text-red-700'
                  }`}
                >
                  {formatDigits(idx + 1, lang)}. {t(pg.heading)}
                </button>
              ))}
            </div>

            {/* Reader Content Page */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-12 sm:py-10 bg-white">
              {(() => {
                const pg = readingPub.readerPages[pageIdx];
                const bodyLines = pg.body[lang] ?? pg.body.en;
                return (
                  <div className="mx-auto max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                      {isBn
                        ? `অধ্যায় ${formatDigits(pageIdx + 1, lang)}`
                        : `Section ${pageIdx + 1}`}{' '}
                      · {t(pg.author)}
                    </p>
                    <h4 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                      {t(pg.heading)}
                    </h4>
                    <div className="mt-4 h-1 w-16 rounded-full bg-red-700" />
                    <div className="mt-6 space-y-5 text-base sm:text-lg leading-[1.85] text-slate-700">
                      {bodyLines.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Reader Footer Pagination */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-3.5">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 border border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/25 active:scale-[0.98] transition-all duration-200 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{isBn ? 'পূর্ববর্তী' : 'Previous'}</span>
              </button>

              <span className="text-xs font-bold text-slate-500">
                {formatDigits(pageIdx + 1, lang)} /{' '}
                {formatDigits(readingPub.readerPages.length, lang)}
              </span>

              <button
                type="button"
                disabled={pageIdx === readingPub.readerPages.length - 1}
                onClick={() =>
                  setPageIdx((i) => Math.min(readingPub.readerPages.length - 1, i + 1))
                }
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-40"
              >
                <span>{isBn ? 'পরবর্তী' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
