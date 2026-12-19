import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESOURCES, SIGNIFICANCE_CONTENT, TIMELINE_CONTENT } from '../../data/siteContent';
import { LotusIcon } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function HeritagePreviewSection({ onOpenHeritagePage }) {
  const { t, isBn } = useLanguage();

  return (
    <section className="relative py-20 sm:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-red-50 via-white to-red-50/70 p-7 sm:p-10 lg:p-12 shadow-sm ring-1 ring-red-700/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Editorial Summary & CTA (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-700 ring-1 ring-red-700/15 mb-4">
                <LotusIcon className="w-6 h-4 shrink-0" color="#B91C1C" />
                <span>{t(TIMELINE_CONTENT.eyebrow)}</span>
              </div>

              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-red-700 tracking-tight ${
                  isBn ? 'leading-[1.3]' : 'leading-tight'
                }`}
              >
                {t(TIMELINE_CONTENT.pageCtaTitle)}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t(TIMELINE_CONTENT.pageCtaDesc)}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenHeritagePage}
                  className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-red-700 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:bg-red-800 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 focus-visible:ring-offset-2"
                >
                  <span>{t(TIMELINE_CONTENT.pageCtaButton)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dual Framed Preview Imagery (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <ResilientImage
                    src={RESOURCES.flickrPhotos.ceremonySix}
                    fallback={RESOURCES.significanceArt}
                    alt={t(SIGNIFICANCE_CONTENT.title)}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200 mt-6">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <ResilientImage
                    src={RESOURCES.flickrPhotos.ceremonyFive}
                    fallback={RESOURCES.heroArtFallback}
                    alt={t(TIMELINE_CONTENT.title)}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
