import { useState } from 'react';
import { Play, SquareArrowUpRightExit } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LIVESTREAM_CONTENT, RESOURCES } from '../../data/siteContent';
import { SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function LivestreamSection() {
  const { t } = useLanguage();
  const [platform, setPlatform] = useState('youtube');

  const isYoutube = platform === 'youtube';
  const current = isYoutube ? LIVESTREAM_CONTENT.youtube : LIVESTREAM_CONTENT.facebook;

  return (
    <section id="livestream" className="relative py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(LIVESTREAM_CONTENT.eyebrow)}
          title={t(LIVESTREAM_CONTENT.title)}
          subtitle={t(LIVESTREAM_CONTENT.subtitle)}
        />

        {/* Platform Switcher */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full bg-white p-1.5 shadow-xs border border-slate-200">
            <button
              type="button"
              onClick={() => setPlatform('youtube')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                isYoutube
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-red-50 hover:text-red-700'
              }`}
            >
              {t(LIVESTREAM_CONTENT.tabLabels.youtube)}
            </button>
            <button
              type="button"
              onClick={() => setPlatform('facebook')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                !isYoutube
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-red-50 hover:text-red-700'
              }`}
            >
              {t(LIVESTREAM_CONTENT.tabLabels.facebook)}
            </button>
          </div>
        </div>

        {/* Main Broadcast Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Broadcast Stage (7 cols) */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl bg-red-800 text-white shadow-xl ring-1 ring-red-800">
            <div className="relative aspect-video lg:flex-1 overflow-hidden">
              <ResilientImage
                src={
                  isYoutube
                    ? RESOURCES.flickrPhotos.ceremonyTwo
                    : RESOURCES.flickrPhotos.ceremonyFour
                }
                fallback={RESOURCES.heroArtFallback}
                alt={t(current.name)}
                style={{ objectPosition: isYoutube ? '58% 12%' : '50% 42%' }}
                className="h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-950/90 via-red-800/50 to-red-800/25" />

              {/* Center Play Control (Industry Standard Video Affordance) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-20 w-20 aspect-square shrink-0 items-center justify-center rounded-full bg-red-700 text-white ring-4 ring-white/35 shadow-xl hover:scale-105 hover:bg-red-800 active:scale-95 transition-all duration-200 ease-out"
                  aria-label={t(current.cta)}
                >
                  <Play className="w-8 h-8 fill-white ml-1" />
                </a>
                <h3 className="mt-5 text-xl sm:text-2xl font-bold text-white">
                  {t(current.name)}
                </h3>
              </div>
            </div>

            {/* Stage Footer Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-red-700 border-t border-white/15 mt-auto">
              <p className="text-sm sm:text-base font-medium text-white/95 leading-relaxed">
                {t(current.description)}
              </p>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50 transition-all duration-200 ease-out active:scale-[0.98]"
              >
                <span>{t(current.cta)}</span>
                <SquareArrowUpRightExit className="w-4 h-4 text-red-700 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Five Evenly Aligned Cards Matching Left Column Height (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 lg:grid-rows-5 gap-3.5 h-full">
            {LIVESTREAM_CONTENT.slots.map((slot, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl bg-white px-5 py-4 border border-slate-200 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm font-bold">
                  <span className="text-red-700">{t(slot.time)}</span>
                  <span className="text-slate-600">{t(slot.platform)}</span>
                </div>
                <h4 className="mt-1.5 text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {t(slot.title)}
                </h4>
              </div>
            ))}

            <a
              href={LIVESTREAM_CONTENT.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 border border-slate-200 shadow-xs hover:border-red-700/35 hover:shadow-md transition-all duration-200"
            >
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors leading-snug">
                  {t(LIVESTREAM_CONTENT.youtube.shortTitle)}
                </h4>
                <p className="font-en mt-1 text-sm font-medium text-slate-500 truncate">
                  {LIVESTREAM_CONTENT.youtube.displayUrl}
                </p>
              </div>
              <SquareArrowUpRightExit className="w-4 h-4 text-slate-400 group-hover:text-red-700 shrink-0 transition-colors" />
            </a>

            <a
              href={LIVESTREAM_CONTENT.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 border border-slate-200 shadow-xs hover:border-red-700/35 hover:shadow-md transition-all duration-200"
            >
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors leading-snug">
                  {t(LIVESTREAM_CONTENT.facebook.shortTitle)}
                </h4>
                <p className="font-en mt-1 text-sm font-medium text-slate-500 truncate">
                  {LIVESTREAM_CONTENT.facebook.displayUrl}
                </p>
              </div>
              <SquareArrowUpRightExit className="w-4 h-4 text-slate-400 group-hover:text-red-700 shrink-0 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
