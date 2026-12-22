import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_CONTENT, RESOURCES } from '../data/siteContent';
import { formatDigits } from '../utils/format';
import { SectionLotusBadge } from '../components/common/LotusMotif';
import { ResilientImage } from '../components/common/ResilientImage';

export function PhotoGalleryPage({ onNavigate }) {
  const { lang, t, rt, isBn } = useLanguage();
  const [selectedYear, setSelectedYear] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [lightboxId, setLightboxId] = useState(null);

  const yearCounts = useMemo(() => {
    const counts = { all: GALLERY_CONTENT.items.length };
    for (const edition of GALLERY_CONTENT.editions) {
      counts[edition.id] = GALLERY_CONTENT.items.filter(
        (item) => item.yearKey === edition.id
      ).length;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_CONTENT.items.filter((item) => {
      if (selectedYear !== 'all' && item.yearKey !== selectedYear) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        item.title.en,
        item.title.bn,
        item.caption.en,
        item.caption.bn,
        item.year.en,
        item.year.bn,
        item.yearKey,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedYear, activeCategory, query]);

  const groupedEditions = useMemo(() => {
    const targetEditions =
      selectedYear === 'all'
        ? GALLERY_CONTENT.editions
        : GALLERY_CONTENT.editions.filter((ed) => ed.id === selectedYear);

    return targetEditions
      .map((edition) => ({
        edition,
        items: filteredItems.filter((item) => item.yearKey === edition.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedYear, filteredItems]);

  const lightboxIdx = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredItems.findIndex((item) => item.id === lightboxId);
  }, [lightboxId, filteredItems]);

  const activePhoto = lightboxIdx >= 0 ? filteredItems[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxId(null);
      if (e.key === 'ArrowRight') {
        const next = filteredItems[(lightboxIdx + 1) % filteredItems.length];
        if (next) setLightboxId(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          filteredItems[(lightboxIdx - 1 + filteredItems.length) % filteredItems.length];
        if (prev) setLightboxId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filteredItems]);

  const getCategoryLabel = (catId) => {
    const match = GALLERY_CONTENT.categories.find((c) => c.id === catId);
    return match ? t(match.label) : '';
  };

  return (
    <div>
      {/* Dedicated Page Hero Banner (Seamless under shared Navbar, centered content) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-800 via-red-700 to-red-950 pt-32 sm:pt-36 pb-20 sm:pb-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <ResilientImage
            src={RESOURCES.heroArtFallback}
            fallback={RESOURCES.heroArtFallback}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(127, 29, 29, 0.72) 0%, rgba(153, 27, 27, 0.25) 22%, rgba(153, 27, 27, 0) 42%), linear-gradient(125deg, rgba(127, 29, 29, 0.90) 0%, rgba(185, 28, 28, 0.80) 50%, rgba(69, 10, 10, 0.90) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.13) 0%, transparent 48%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionLotusBadge light />

          <h1
            className={`text-4xl sm:text-5xl font-bold tracking-tight text-white ${
              isBn ? 'leading-[1.26]' : 'leading-[1.14]'
            }`}
          >
            {t(GALLERY_CONTENT.pageTitle)}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg text-white/90 leading-relaxed">
            {rt(GALLERY_CONTENT.pageSubtitle)}
          </p>

          {/* Annual Edition Quick Jump Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {GALLERY_CONTENT.editions.map((edition, idx) => (
              <a
                key={edition.id}
                href={`#photo-year-${edition.id}`}
                onClick={() => setSelectedYear('all')}
                className={`rounded-full px-6 py-2.5 text-sm font-bold active:scale-[0.98] transition-all duration-200 ${
                  idx === 0
                    ? 'bg-white text-red-700 hover:bg-red-50 shadow-md'
                    : 'bg-red-800/75 text-white border border-white/30 hover:bg-red-800'
                }`}
              >
                {t(edition.yearLabel)} · {t(edition.bengaliYear)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Annual Photo Archive Section */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Unified Annual Year, Category & Search Toolbar */}
          <div className="rounded-3xl bg-white p-4 sm:p-5 shadow-xs border border-slate-200 space-y-4">
            {/* Row 1: Annual Edition Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
              <div
                role="tablist"
                aria-label={isBn ? 'বর্ষ অনুযায়ী ছবি দেখুন' : 'Filter photos by year'}
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === 'all'}
                  onClick={() => {
                    setSelectedYear('all');
                    setLightboxId(null);
                  }}
                  className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                    selectedYear === 'all'
                      ? 'bg-red-700 text-white border-red-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                  }`}
                >
                  <span>{t(GALLERY_CONTENT.allYearsLabel)}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-sm font-bold tabular-nums leading-none ${
                      selectedYear === 'all'
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    {formatDigits(yearCounts.all, lang)}
                  </span>
                </button>

                {GALLERY_CONTENT.editions.map((edition) => {
                  const active = selectedYear === edition.id;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedYear(edition.id);
                        setLightboxId(null);
                      }}
                      className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                        active
                          ? 'bg-red-700 text-white border-red-700 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                      }`}
                    >
                      <span>{t(edition.yearLabel)}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-sm font-bold tabular-nums leading-none ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-slate-700'
                        }`}
                      >
                        {formatDigits(yearCounts[edition.id], lang)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-sm font-semibold text-slate-600 tabular-nums">
                {isBn
                  ? `মোট ${formatDigits(filteredItems.length, lang)}টি আলোকচিত্র`
                  : `${filteredItems.length} Archived Photographs`}
              </p>
            </div>

            {/* Row 2: Category Pills + Live Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {GALLERY_CONTENT.categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setLightboxId(null);
                      }}
                      className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                        active
                          ? 'bg-red-700 text-white border-red-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                      }`}
                    >
                      {t(cat.label)}
                    </button>
                  );
                })}
              </div>

              <div className="relative lg:w-80">
                <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setLightboxId(null);
                  }}
                  placeholder={t(GALLERY_CONTENT.searchPlaceholder)}
                  aria-label={t(GALLERY_CONTENT.searchPlaceholder)}
                  className="w-full rounded-full bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Annual Grouped Photo Chapters */}
          {groupedEditions.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-white p-12 text-center border border-slate-200 shadow-xs">
              <p className="text-base font-semibold text-slate-900">
                {isBn
                  ? 'আপনার অনুসন্ধানের সাথে কোনো আলোকচিত্র মেলেনি।'
                  : 'No photographs matched your selected filters.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedYear('all');
                  setActiveCategory('all');
                  setQuery('');
                }}
                className="mt-4 cursor-pointer rounded-full bg-red-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'সকল আলোকচিত্র দেখুন' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="mt-12 space-y-16">
              {groupedEditions.map(({ edition, items }) => (
                <section
                  key={edition.id}
                  id={`photo-year-${edition.id}`}
                  className="scroll-mt-24"
                >
                  {/* Annual Edition Chapter Header Card */}
                  <div className="rounded-3xl bg-gradient-to-br from-red-50/90 via-white to-red-50/55 border border-red-700/15 p-6 sm:p-8 shadow-xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full bg-red-700 px-4 py-1 text-sm font-bold text-white shadow-xs">
                            {t(edition.yearLabel)} · {t(edition.bengaliYear)}
                          </span>
                          <span className="text-sm font-semibold text-red-700">
                            {t(edition.dateLabel)}
                          </span>
                        </div>
                        <h2
                          className={`mt-3 text-[clamp(1.375rem,5.8vw,1.625rem)] sm:text-3xl font-bold text-slate-900 tracking-tight ${
                            isBn ? 'leading-[1.3]' : 'leading-snug'
                          }`}
                        >
                          {rt(edition.title)}
                        </h2>
                        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-600 leading-relaxed">
                          {rt(edition.summary)}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700 border border-red-700/20 shadow-xs tabular-nums">
                          {isBn
                            ? `${formatDigits(items.length, lang)}টি ছবি`
                            : `${items.length} ${items.length === 1 ? 'Photo' : 'Photos'}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Annual Photo Grid */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLightboxId(item.id)}
                        className="group cursor-pointer relative overflow-hidden rounded-3xl bg-slate-900 text-left shadow-md ring-1 ring-slate-200 aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                      >
                        <ResilientImage
                          src={item.src}
                          fallback={item.fallback}
                          alt={t(item.title)}
                          style={{ objectPosition: item.objectPosition || '50% 20%' }}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                        <div className="absolute top-4 left-4">
                          <span className="inline-flex items-center rounded-full bg-red-700/90 px-3 py-1 text-sm font-semibold text-white backdrop-blur-xs">
                            {getCategoryLabel(item.category)}
                          </span>
                        </div>

                        <div className="absolute top-4 right-4 flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity backdrop-blur-sm">
                          <Expand className="w-4 h-4" />
                        </div>

                        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                          <p className="text-sm font-semibold text-red-100 mb-1">
                            {t(item.year)}
                          </p>
                          <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                            {rt(item.title)}
                          </h3>
                          <p className="mt-1 text-sm text-white/85 line-clamp-2">
                            {rt(item.caption)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closing Cross-Navigation Strip */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-50 p-7 sm:p-10 shadow-xs border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-red-700">
                {isBn ? 'আরও অন্বেষণ করুন' : 'Continue Exploring'}
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
                {isBn
                  ? 'বার্ষিক ভিডিও গ্যালারি, ঐতিহ্য এবং মঙ্গলালোক স্মরণিকা দেখুন'
                  : 'Explore the Annual Video Archive, Heritage Timeline & Publications'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ id: 'video-gallery', type: 'page' })}
                className="cursor-pointer rounded-full bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'ভিডিও গ্যালারি' : 'Video Gallery'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'heritage-timeline', type: 'page' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'ঐতিহ্য ও ইতিহাস' : 'Heritage & Timeline'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'publications', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-700 border border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'স্মরণিকা' : 'Publications'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/92 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-red-700 ring-1 ring-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5 text-white">
              <span className="text-sm font-semibold text-red-100">
                {formatDigits(lightboxIdx + 1, lang)} / {formatDigits(filteredItems.length, lang)} ·{' '}
                {t(activePhoto.year)} · {getCategoryLabel(activePhoto.category)}
              </span>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close lightbox'}
                className="cursor-pointer inline-flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-red-700 active:scale-95 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-slate-900 flex items-center justify-center max-h-[68vh] overflow-hidden">
              <ResilientImage
                src={activePhoto.src}
                fallback={activePhoto.fallback}
                alt={t(activePhoto.title)}
                className="max-h-[68vh] w-auto object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        filteredItems[
                          (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
                        ];
                      if (prev) setLightboxId(prev.id);
                    }}
                    aria-label={isBn ? 'আগের ছবি' : 'Previous photo'}
                    className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 aspect-square items-center justify-center rounded-full bg-red-800/85 text-white border border-white/25 hover:bg-red-700 active:scale-95 transition-all duration-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = filteredItems[(lightboxIdx + 1) % filteredItems.length];
                      if (next) setLightboxId(next.id);
                    }}
                    aria-label={isBn ? 'পরের ছবি' : 'Next photo'}
                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 aspect-square items-center justify-center rounded-full bg-red-800/85 text-white border border-white/25 hover:bg-red-700 active:scale-95 transition-all duration-200"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-red-700 text-white border-t border-white/15">
              <h3 className="text-lg font-bold">{t(activePhoto.title)}</h3>
              <p className="mt-1.5 text-sm text-white/90 leading-relaxed">
                {t(activePhoto.caption)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
