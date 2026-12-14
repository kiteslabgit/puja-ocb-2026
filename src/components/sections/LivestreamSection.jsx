import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LIVESTREAM_CONTENT, RESOURCES } from '../../data/siteContent';
import { SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function LivestreamSection() {
  const { t, isBn } = useLanguage();
  const [platform, setPlatform] = useState('youtube');

  const isYoutube = platform === 'youtube';
  const current = isYoutube ? LIVESTREAM_CONTENT.youtube : LIVESTREAM_CONTENT.facebook;

  return (
    <section id="livestream" className="relative py-20 sm:py-24 bg-navy-50/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(LIVESTREAM_CONTENT.eyebrow)}
          title={t(LIVESTREAM_CONTENT.title)}
          subtitle={t(LIVESTREAM_CONTENT.subtitle)}
        />

        {/* Platform Switcher */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full bg-white p-1.5 shadow-sm ring-1 ring-navy-900/10">
            <button
              type="button"
              onClick={() => setPlatform('youtube')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                isYoutube
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'text-navy-800 hover:text-lotus-600'
              }`}
            >
              {t(LIVESTREAM_CONTENT.tabLabels.youtube)}
            </button>
            <button
              type="button"
              onClick={() => setPlatform('facebook')}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
                !isYoutube
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'text-navy-800 hover:text-lotus-600'
              }`}
            >
              {t(LIVESTREAM_CONTENT.tabLabels.facebook)}
            </button>
          </div>
        </div>

        {/* Main Broadcast Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Broadcast Stage (7 cols) */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl bg-navy-950 text-white shadow-2xl ring-1 ring-navy-900/15">
            <div className="relative aspect-video overflow-hidden">
              <ResilientImage
                src={
                  isYoutube
                    ? RESOURCES.flickrPhotos.ceremonyTwo
                    : RESOURCES.flickrPhotos.ceremonyFour
                }
                fallback={RESOURCES.heroArtFallback}
                alt={t(current.name)}
                className="h-full w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/35" />

              {/* Center Play Control (Industry Standard Video Affordance) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-20 w-20 items-center justify-center rounded-full bg-lotus-500 text-white shadow-[0_0_45px_rgba(223,86,140,0.65)] hover:scale-105 hover:bg-lotus-400 transition-all"
                  aria-label={t(current.cta)}
                >
                  <Play className="w-8 h-8 fill-white ml-1" />
                </a>
                <h3 className="mt-5 text-xl sm:text-2xl font-bold text-white">
                  {t(current.name)}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-lotus-200">
                  {t(current.handle)}
                </p>
              </div>
            </div>

            {/* Stage Footer Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-navy-900/95 border-t border-white/10 mt-auto">
              <p className="text-sm text-navy-100/85 leading-relaxed max-w-lg">
                {t(current.description)}
              </p>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-lotus-50 transition-colors"
              >
                <span>{t(current.cta)}</span>
                <ExternalLink className="w-4 h-4 text-lotus-600" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Schedule + Direct Platform Links (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="rounded-3xl bg-white p-6 sm:p-7 ring-1 ring-navy-900/10 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-lotus-700 mb-4">
                {isBn ? 'লাইভ সম্প্রচার সূচি · ২৩ জানুয়ারি' : 'Live Broadcast Schedule · 23 January'}
              </p>

              <div className="space-y-3.5">
                {LIVESTREAM_CONTENT.slots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-navy-50/75 p-4 ring-1 ring-navy-900/8"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-lotus-700">{t(slot.time)}</span>
                      <span className="text-navy-700">{t(slot.platform)}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm sm:text-base font-bold text-navy-900">
                      {t(slot.title)}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual Direct Channel Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={LIVESTREAM_CONTENT.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white p-5 ring-1 ring-navy-900/10 shadow-sm hover:ring-lotus-400 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-navy-900 group-hover:text-lotus-700 transition-colors">
                    {t(LIVESTREAM_CONTENT.youtube.shortTitle)}
                  </p>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-lotus-600 shrink-0" />
                </div>
                <p className="text-xs text-slate-500 mt-1.5">{t(LIVESTREAM_CONTENT.youtube.handle)}</p>
              </a>

              <a
                href={LIVESTREAM_CONTENT.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white p-5 ring-1 ring-navy-900/10 shadow-sm hover:ring-lotus-400 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-navy-900 group-hover:text-lotus-700 transition-colors">
                    {t(LIVESTREAM_CONTENT.facebook.shortTitle)}
                  </p>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-lotus-600 shrink-0" />
                </div>
                <p className="text-xs text-slate-500 mt-1.5">{t(LIVESTREAM_CONTENT.facebook.handle)}</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
