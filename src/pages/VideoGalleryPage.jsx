import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Search, SquareArrowUpRightExit, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESOURCES } from '../data/siteContent';
import { VIDEO_GALLERY_ITEMS, VIDEO_GALLERY_META } from '../data/videoGalleryData';
import { formatDigits } from '../utils/format';
import { SectionLotusBadge } from '../components/common/LotusMotif';
import { ResilientImage } from '../components/common/ResilientImage';

export function VideoGalleryPage({ onNavigate }) {
  const { lang, t, rt, isBn } = useLanguage();
  const [selectedYear, setSelectedYear] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [activeVideoId, setActiveVideoId] = useState(null);

  const yearCounts = useMemo(() => {
    const counts = { all: VIDEO_GALLERY_ITEMS.length };
    for (const ed of VIDEO_GALLERY_META.editions) {
      counts[ed.id] = VIDEO_GALLERY_ITEMS.filter((v) => v.yearKey === ed.id).length;
    }
    return counts;
  }, []);

  const categoryCounts = useMemo(() => {
    const base =
      selectedYear === 'all'
        ? VIDEO_GALLERY_ITEMS
        : VIDEO_GALLERY_ITEMS.filter((v) => v.yearKey === selectedYear);
    return {
      all: base.length,
      coverage: base.filter((v) => v.category === 'coverage').length,
      performances: base.filter((v) => v.category === 'performances').length,
    };
  }, [selectedYear]);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEO_GALLERY_ITEMS.filter((video) => {
      if (selectedYear !== 'all' && video.yearKey !== selectedYear) return false;
      if (activeCategory !== 'all' && video.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        video.title.en,
        video.title.bn,
        video.publishDate.en,
        video.publishDate.bn,
        video.publishDateIso,
        video.duration.en,
        video.duration.bn,
        video.yearKey,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedYear, activeCategory, query]);

  const visibleEditions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const candidates =
      selectedYear === 'all'
        ? VIDEO_GALLERY_META.editions
        : VIDEO_GALLERY_META.editions.filter((ed) => ed.id === selectedYear);

    return candidates
      .map((edition) => ({
        edition,
        videos: filteredVideos.filter((v) => v.yearKey === edition.id),
      }))
      .filter(({ edition, videos }) => {
        if (edition.hasEmbeddedVideos) return videos.length > 0;
        if (q) {
          const hay = [
            edition.id,
            edition.yearLabel.en,
            edition.yearLabel.bn,
            edition.title.en,
            edition.title.bn,
            edition.summary.en,
            edition.summary.bn,
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        }
        return activeCategory === 'all' || selectedYear === edition.id;
      });
  }, [selectedYear, activeCategory, query, filteredVideos]);

  const activeIdx = useMemo(() => {
    if (!activeVideoId) return -1;
    return filteredVideos.findIndex((v) => v.id === activeVideoId);
  }, [activeVideoId, filteredVideos]);

  const activeVideo = activeIdx >= 0 ? filteredVideos[activeIdx] : null;

  useEffect(() => {
    if (activeIdx < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveVideoId(null);
      if (e.key === 'ArrowRight') {
        const next = filteredVideos[(activeIdx + 1) % filteredVideos.length];
        if (next) setActiveVideoId(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          filteredVideos[(activeIdx - 1 + filteredVideos.length) % filteredVideos.length];
        if (prev) setActiveVideoId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, filteredVideos]);

  const getCategoryLabel = (categoryId) => {
    const match = VIDEO_GALLERY_META.categories.find((c) => c.id === categoryId);
    return match ? t(match.shortLabel) : '';
  };

  const renderVideoCard = (video) => (
    <article
      key={video.id}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-xs border border-slate-200 hover:shadow-lg hover:border-red-700/30 transition-all duration-300"
    >
      {/* Lazy-Loaded 16:9 Thumbnail Stage */}
      <button
        type="button"
        onClick={() => setActiveVideoId(video.id)}
        aria-label={`${isBn ? 'চালান:' : 'Play:'} ${t(video.title)}`}
        className="relative aspect-video w-full cursor-pointer overflow-hidden bg-slate-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700"
      >
        <ResilientImage
          src={video.thumbnail}
          fallback={RESOURCES.heroArtFallback}
          alt={t(video.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

        {/* Centered Play Trigger */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 aspect-square items-center justify-center rounded-full bg-red-700 text-white ring-4 ring-white/35 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-red-800">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </span>
        </div>

        {/* Duration Pill */}
        <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/85 px-3 py-1 text-sm font-bold text-white tabular-nums border border-white/15 backdrop-blur-xs">
          {t(video.duration)}
        </span>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span className="text-red-700 truncate">{getCategoryLabel(video.category)}</span>
          <span className="shrink-0 text-slate-500">{t(video.publishDate)}</span>
        </div>

        <h3 className="mt-2.5 text-base font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-red-700 transition-colors">
          <button
            type="button"
            onClick={() => setActiveVideoId(video.id)}
            className="cursor-pointer text-left focus:outline-none"
          >
            {t(video.title)}
          </button>
        </h3>

        <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveVideoId(video.id)}
            className="cursor-pointer inline-flex items-center gap-1.5 text-sm font-bold text-red-700 hover:text-red-800 transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isBn ? 'ভিডিও দেখুন' : 'Watch Video'}</span>
          </button>

          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-red-700 transition-colors"
          >
            <span>{isBn ? 'ইউটিউব' : 'YouTube'}</span>
            <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </article>
  );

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
            {t(VIDEO_GALLERY_META.pageTitle)}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg text-white/90 leading-relaxed">
            {rt(VIDEO_GALLERY_META.pageSubtitle)}
          </p>

          {/* Annual Edition Quick Jump & Official Channel CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {VIDEO_GALLERY_META.editions.map((edition, idx) => (
              <a
                key={edition.id}
                href={`#video-year-${edition.id}`}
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

      {/* Main Annual Video Archive Section */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Unified Annual Year, Category, Search & Channel Toolbar */}
          <div className="rounded-3xl bg-white p-4 sm:p-5 shadow-xs border border-slate-200 space-y-4">
            {/* Row 1: Annual Edition Selector + Official YouTube Link */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
              <div
                role="tablist"
                aria-label={isBn ? 'বর্ষ অনুযায়ী ভিডিও দেখুন' : 'Filter videos by year'}
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === 'all'}
                  onClick={() => {
                    setSelectedYear('all');
                    setActiveVideoId(null);
                  }}
                  className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                    selectedYear === 'all'
                      ? 'bg-red-700 text-white border-red-700 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                  }`}
                >
                  <span>{t(VIDEO_GALLERY_META.allYearsLabel)}</span>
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

                {VIDEO_GALLERY_META.editions.map((edition) => {
                  const active = selectedYear === edition.id;
                  const count = yearCounts[edition.id];
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedYear(edition.id);
                        setActiveVideoId(null);
                      }}
                      className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                        active
                          ? 'bg-red-700 text-white border-red-700 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                      }`}
                    >
                      <span>{t(edition.yearLabel)}</span>
                      {count > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-sm font-bold tabular-nums leading-none ${
                            active ? 'bg-white/20 text-white' : 'bg-white text-slate-700'
                          }`}
                        >
                          {formatDigits(count, lang)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <a
                href={VIDEO_GALLERY_META.channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-700 hover:text-white hover:border-red-700 active:scale-[0.98] transition-all duration-200 ease-out whitespace-nowrap"
              >
                <span>{isBn ? 'ইউটিউব চ্যানেল' : 'YouTube Channel'}</span>
                <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            {/* Row 2: Category Tabs + Live Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {VIDEO_GALLERY_META.categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setActiveVideoId(null);
                      }}
                      className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                        active
                          ? 'bg-red-700 text-white border-red-700 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                      }`}
                    >
                      <span>{t(cat.label)}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-sm font-bold tabular-nums leading-none ${
                          active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {formatDigits(categoryCounts[cat.id], lang)}
                      </span>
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
                    setActiveVideoId(null);
                  }}
                  placeholder={t(VIDEO_GALLERY_META.searchPlaceholder)}
                  aria-label={t(VIDEO_GALLERY_META.searchPlaceholder)}
                  className="w-full rounded-full bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Annual Video Editions */}
          {visibleEditions.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-white p-12 text-center border border-slate-200 shadow-xs">
              <p className="text-base font-semibold text-slate-900">
                {isBn
                  ? 'আপনার অনুসন্ধানের সাথে কোনো ভিডিও মেলেনি।'
                  : 'No videos matched your search.'}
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
                {isBn ? 'সকল ভিডিও দেখুন' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="mt-12 space-y-16">
              {visibleEditions.map(({ edition, videos }) => {
                const coverageVideos = videos.filter((v) => v.category === 'coverage');
                const performanceVideos = videos.filter((v) => v.category === 'performances');
                const showGroupedSubsections =
                  edition.hasEmbeddedVideos &&
                  activeCategory === 'all' &&
                  query.trim().length === 0 &&
                  coverageVideos.length > 0 &&
                  performanceVideos.length > 0;

                return (
                  <section
                    key={edition.id}
                    id={`video-year-${edition.id}`}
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
                          {edition.hasEmbeddedVideos ? (
                            <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700 border border-red-700/20 shadow-xs tabular-nums">
                              {isBn
                                ? `${formatDigits(videos.length, lang)}টি ভিডিও`
                                : `${videos.length} Videos`}
                            </span>
                          ) : (
                            <a
                              href={VIDEO_GALLERY_META.channel.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-red-800 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                            >
                              <span>
                                {isBn ? 'ইউটিউব আর্কাইভ দেখুন' : 'Browse YouTube Archive'}
                              </span>
                              <SquareArrowUpRightExit className="w-4 h-4 shrink-0" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Embedded Video Grids for Indexed Editions */}
                    {edition.hasEmbeddedVideos &&
                      (showGroupedSubsections ? (
                        <div className="mt-8 space-y-12">
                          <div>
                            <div className="flex items-center gap-4 mb-6">
                              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                {t(VIDEO_GALLERY_META.categories[1].label)}
                              </h3>
                              <div className="h-px flex-1 bg-gradient-to-r from-red-700/20 via-red-700/10 to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                              {coverageVideos.map(renderVideoCard)}
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center gap-4 mb-6">
                              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                                {t(VIDEO_GALLERY_META.categories[2].label)}
                              </h3>
                              <div className="h-px flex-1 bg-gradient-to-r from-red-700/20 via-red-700/10 to-transparent" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                              {performanceVideos.map(renderVideoCard)}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {videos.map(renderVideoCard)}
                        </div>
                      ))}
                  </section>
                );
              })}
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
                  ? 'বার্ষিক ফটো গ্যালারি, সরাসরি সম্প্রচার ও মঙ্গলালোক স্মরণিকা দেখুন'
                  : 'Explore the Annual Photo Gallery, Livestream & Publications'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ id: 'photo-gallery', type: 'page' })}
                className="cursor-pointer rounded-full bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'ফটো গ্যালারি' : 'Photo Gallery'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'livestream', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'সরাসরি সম্প্রচার' : 'Livestream'}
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

      {/* Embedded YouTube Theater Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activeVideo.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/92 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setActiveVideoId(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-red-700 ring-1 ring-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-red-100 min-w-0">
                <span className="shrink-0 tabular-nums">
                  {formatDigits(activeIdx + 1, lang)} / {formatDigits(filteredVideos.length, lang)}
                </span>
                <span className="text-white/40">·</span>
                <span className="truncate">{getCategoryLabel(activeVideo.category)}</span>
                <span className="hidden sm:inline text-white/40">·</span>
                <span className="hidden sm:inline shrink-0">{t(activeVideo.publishDate)}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideoId(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close video player'}
                className="cursor-pointer inline-flex h-9 w-9 aspect-square shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-red-700 active:scale-95 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 16:9 YouTube Privacy-Enhanced Embed */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                key={activeVideo.youtubeId}
                src={activeVideo.embedUrl}
                title={t(activeVideo.title)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {/* Modal Footer with Prev/Next & Direct YouTube Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-red-700 text-white border-t border-white/15">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {t(activeVideo.title)}
                </h3>
                <p className="mt-1 text-sm text-white/85">
                  {t(VIDEO_GALLERY_META.channel.name)} · {t(activeVideo.duration)} ·{' '}
                  {t(activeVideo.publishDate)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {filteredVideos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prev =
                          filteredVideos[
                            (activeIdx - 1 + filteredVideos.length) % filteredVideos.length
                          ];
                        if (prev) setActiveVideoId(prev.id);
                      }}
                      aria-label={isBn ? 'আগের ভিডিও' : 'Previous video'}
                      className="cursor-pointer inline-flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-white/15 text-white border border-white/25 hover:bg-white hover:text-red-700 active:scale-95 transition-all duration-200"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = filteredVideos[(activeIdx + 1) % filteredVideos.length];
                        if (next) setActiveVideoId(next.id);
                      }}
                      aria-label={isBn ? 'পরের ভিডিও' : 'Next video'}
                      className="cursor-pointer inline-flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-white/15 text-white border border-white/25 hover:bg-white hover:text-red-700 active:scale-95 transition-all duration-200"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
                >
                  <span>{isBn ? 'ইউটিউবে দেখুন' : 'Watch on YouTube'}</span>
                  <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
