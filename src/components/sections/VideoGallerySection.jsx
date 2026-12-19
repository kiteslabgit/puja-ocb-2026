import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESOURCES } from '../../data/siteContent';
import { VIDEO_GALLERY_ITEMS, VIDEO_GALLERY_META } from '../../data/videoGalleryData';
import { formatDigits } from '../../utils/format';
import { SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

const INITIAL_VISIBLE = 9;

export function VideoGallerySection() {
  const { lang, t, isBn } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);

  const categoryCounts = useMemo(() => {
    const coverage = VIDEO_GALLERY_ITEMS.filter((v) => v.category === 'coverage').length;
    const performances = VIDEO_GALLERY_ITEMS.filter((v) => v.category === 'performances').length;
    return {
      all: VIDEO_GALLERY_ITEMS.length,
      coverage,
      performances,
    };
  }, []);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEO_GALLERY_ITEMS.filter((video) => {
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
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const visibleVideos =
    showAll || query.trim().length > 0
      ? filteredVideos
      : filteredVideos.slice(0, INITIAL_VISIBLE);

  const hasMore =
    !showAll && query.trim().length === 0 && filteredVideos.length > INITIAL_VISIBLE;

  const activeVideo = activeIdx !== null ? filteredVideos[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) => (i === null ? null : (i + 1) % filteredVideos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + filteredVideos.length) % filteredVideos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, filteredVideos.length]);

  const getCategoryLabel = (categoryId) => {
    const match = VIDEO_GALLERY_META.categories.find((c) => c.id === categoryId);
    return match ? t(match.shortLabel) : '';
  };

  return (
    <section id="video-gallery" className="relative py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(VIDEO_GALLERY_META.eyebrow)}
          title={t(VIDEO_GALLERY_META.title)}
          subtitle={t(VIDEO_GALLERY_META.subtitle)}
        />

        {/* Unified Category Filter, Search & Official Channel Bar */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-red-50/70 p-3.5 sm:p-4 ring-1 ring-red-700/12">
          <div
            role="tablist"
            aria-label={isBn ? 'ভিডিও বিভাগ নির্বাচন' : 'Filter videos by category'}
            className="flex flex-wrap gap-1.5"
          >
            {VIDEO_GALLERY_META.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setShowAll(false);
                    setActiveIdx(null);
                  }}
                  className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-red-700 text-white shadow-sm'
                      : 'bg-white text-red-800 hover:bg-amber-50 hover:text-amber-800'
                  }`}
                >
                  <span>{t(cat.label)}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {formatDigits(categoryCounts[cat.id], lang)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:shrink-0">
            <div className="relative sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(null);
                }}
                placeholder={t(VIDEO_GALLERY_META.searchPlaceholder)}
                aria-label={t(VIDEO_GALLERY_META.searchPlaceholder)}
                className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm text-red-950 placeholder:text-slate-400 ring-1 ring-red-700/15 focus:outline-none focus:ring-2 focus:ring-red-700"
              />
            </div>

            <a
              href={VIDEO_GALLERY_META.channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-red-700 ring-1 ring-red-700/15 hover:bg-red-700 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>{isBn ? 'ইউটিউব চ্যানেল' : 'YouTube Channel'}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Consistent & Symmetrical 3-Column Video Grid */}
        {filteredVideos.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-red-50/50 p-12 text-center ring-1 ring-red-700/10">
            <p className="text-base font-semibold text-red-700">
              {isBn
                ? 'আপনার অনুসন্ধানের সাথে কোনো ভিডিও মেলেনি।'
                : 'No videos matched your search.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
                setShowAll(false);
              }}
              className="mt-4 cursor-pointer rounded-full bg-red-700 px-5 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
            >
              {isBn ? 'সকল ভিডিও দেখুন' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleVideos.map((video, idx) => (
                <article
                  key={video.id}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-red-700/12 hover:shadow-xl hover:ring-amber-400 transition-all duration-300"
                >
                  {/* Lazy-Loaded 16:9 Thumbnail Stage */}
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`${isBn ? 'চালান:' : 'Play:'} ${t(video.title)}`}
                    className="relative aspect-video w-full cursor-pointer overflow-hidden bg-red-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"
                  >
                    <ResilientImage
                      src={video.thumbnail}
                      fallback={RESOURCES.heroArtFallback}
                      alt={t(video.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-red-950/75 via-red-950/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                    {/* Centered Play Trigger */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-700/92 text-white ring-4 ring-amber-300/45 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-300 group-hover:text-red-950">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Duration Pill */}
                    <span className="absolute bottom-3 right-3 rounded-lg bg-red-950/85 px-2.5 py-1 text-[11px] font-bold text-amber-200 tabular-nums ring-1 ring-amber-300/25 backdrop-blur-xs">
                      {t(video.duration)}
                    </span>
                  </button>

                  {/* Consistent Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="uppercase tracking-wider text-amber-800 truncate">
                        {getCategoryLabel(video.category)}
                      </span>
                      <span className="shrink-0 font-semibold text-slate-500">
                        {t(video.publishDate)}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold text-red-700 leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-amber-800 transition-colors">
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className="cursor-pointer text-left focus:outline-none"
                      >
                        {t(video.title)}
                      </button>
                    </h3>

                    <div className="mt-4 pt-3.5 border-t border-amber-200/80 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className="cursor-pointer inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-700 hover:text-amber-800 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{isBn ? 'ভিডিও দেখুন' : 'Watch Video'}</span>
                      </button>

                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-700 transition-colors"
                      >
                        <span>{isBn ? 'ইউটিউব' : 'YouTube'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Efficient Progressive Expansion Control */}
            {(hasMore || (showAll && filteredVideos.length > INITIAL_VISIBLE && !query.trim())) && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-red-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-amber-700 transition-all hover:-translate-y-0.5"
                  >
                    <span>
                      {isBn
                        ? `সকল ${formatDigits(filteredVideos.length, lang)}টি ভিডিও দেখুন`
                        : `View All ${filteredVideos.length} Videos`}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowAll(false)}
                    className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-amber-50 px-7 py-3 text-sm font-bold text-amber-800 ring-1 ring-amber-300/90 hover:bg-amber-100 transition-colors"
                  >
                    <span>{isBn ? 'সংক্ষিপ্ত তালিকা দেখুন' : 'Show Fewer Videos'}</span>
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Embedded YouTube Theater Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activeVideo.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/92 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-red-700 ring-1 ring-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-amber-200 min-w-0">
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
                onClick={() => setActiveIdx(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close video player'}
                className="cursor-pointer inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-red-700 transition-colors"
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
                <p className="mt-1 text-xs text-red-50/85">
                  {t(VIDEO_GALLERY_META.channel.name)} · {t(activeVideo.duration)} ·{' '}
                  {t(activeVideo.publishDate)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {filteredVideos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx(
                          (i) => (i - 1 + filteredVideos.length) % filteredVideos.length
                        )
                      }
                      aria-label={isBn ? 'আগের ভিডিও' : 'Previous video'}
                      className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 hover:bg-white hover:text-red-700 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((i) => (i + 1) % filteredVideos.length)
                      }
                      aria-label={isBn ? 'পরের ভিডিও' : 'Next video'}
                      className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 hover:bg-white hover:text-red-700 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-4 py-2 text-xs font-bold text-red-950 hover:bg-amber-200 transition-colors"
                >
                  <span>{isBn ? 'ইউটিউবে দেখুন' : 'Watch on YouTube'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
