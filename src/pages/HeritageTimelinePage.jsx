import { useLanguage } from '../context/LanguageContext';
import { RESOURCES, TIMELINE_CONTENT } from '../data/siteContent';
import { LotusIcon } from '../components/common/LotusMotif';
import { ResilientImage } from '../components/common/ResilientImage';
import { SignificanceSection } from '../components/sections/SignificanceSection';
import { TimelineSection } from '../components/sections/TimelineSection';

export function HeritageTimelinePage({ onNavigate }) {
  const { t, isBn } = useLanguage();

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
          <div className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur-sm mb-5">
            <LotusIcon className="w-6 h-4 shrink-0" color="#FFFFFF" />
            <span>{t(TIMELINE_CONTENT.eyebrow)}</span>
          </div>

          <h1
            className={`text-3xl sm:text-5xl font-bold tracking-tight text-white ${
              isBn ? 'leading-[1.28]' : 'leading-[1.15]'
            }`}
          >
            {t(TIMELINE_CONTENT.pageCtaTitle)}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg text-white/90 leading-relaxed">
            {t(TIMELINE_CONTENT.pageCtaDesc)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#significance"
              className="rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-red-700 hover:bg-red-50 active:scale-[0.98] transition-all duration-200 shadow-md"
            >
              {isBn ? 'ঐতিহাসিক ও আধ্যাত্মিক তাৎপর্য' : 'Heritage & Philosophy'}
            </a>
            <a
              href="#timeline"
              className="rounded-full bg-red-800/75 px-6 py-2.5 text-xs sm:text-sm font-bold text-white border border-white/30 hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
            >
              {isBn ? 'বর্ষভিত্তিক বাণী অর্চনা ইতিহাস' : 'Annual Bani Archana Timeline'}
            </a>
          </div>
        </div>
      </section>

      {/* Integrated Section 1: Heritage & Philosophy */}
      <SignificanceSection />

      {/* Integrated Section 2: Vertical Yearly Journey of Bani Archana */}
      <TimelineSection />

      {/* Closing Cross-Navigation Strip */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-xs ring-1 ring-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                {isBn ? 'আরও অন্বেষণ করুন' : 'Continue Exploring'}
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
                {isBn
                  ? 'মঙ্গলালোক স্মরণিকা আর্কাইভ ও অনুষ্ঠানসূচি দেখুন'
                  : 'Explore the Mangalalok Archive, Gallery & 2026 Schedule'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ id: 'schedule', type: 'section' })}
                className="cursor-pointer rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'অনুষ্ঠানসূচি' : '2026 Schedule'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'publications', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'স্মরণিকা আর্কাইভ' : 'Publications'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'video-gallery', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-700 border border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'ভিডিও গ্যালারি' : 'Video Gallery'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
