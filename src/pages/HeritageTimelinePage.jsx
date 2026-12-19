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
      <section className="relative overflow-hidden bg-red-700 pt-32 sm:pt-36 pb-20 sm:pb-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <ResilientImage
            src={RESOURCES.heroArtFallback}
            fallback={RESOURCES.heroArtFallback}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(153, 27, 27, 0.94) 0%, rgba(185, 28, 28, 0.88) 55%, rgba(127, 29, 29, 0.90) 100%)',
            }}
          />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-72 w-96 rounded-full bg-lotus-400/20 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/14 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lotus-100 ring-1 ring-white/25 backdrop-blur-sm mb-5">
            <LotusIcon className="w-6 h-4 shrink-0" color="#FAD3E3" />
            <span>{t(TIMELINE_CONTENT.eyebrow)}</span>
          </div>

          <h1
            className={`text-3xl sm:text-5xl font-bold tracking-tight text-white ${
              isBn ? 'leading-[1.28]' : 'leading-[1.15]'
            }`}
          >
            {t(TIMELINE_CONTENT.pageCtaTitle)}
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg text-red-50/92 leading-relaxed">
            {t(TIMELINE_CONTENT.pageCtaDesc)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#significance"
              className="rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-red-700 hover:bg-lotus-50 transition-colors shadow-md"
            >
              {isBn ? 'ঐতিহাসিক ও আধ্যাত্মিক তাৎপর্য' : 'Heritage & Philosophy'}
            </a>
            <a
              href="#timeline"
              className="rounded-full bg-red-900/65 px-6 py-2.5 text-xs sm:text-sm font-bold text-white ring-1 ring-white/25 hover:bg-lotus-600 transition-colors"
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
      <section className="py-14 bg-red-50/60 border-t border-red-700/12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-sm ring-1 ring-red-700/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-lotus-700">
                {isBn ? 'আরও অন্বেষণ করুন' : 'Continue Exploring'}
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-red-700">
                {isBn
                  ? 'মঙ্গলালোক স্মরণিকা আর্কাইভ ও অনুষ্ঠানসূচি দেখুন'
                  : 'Explore the Mangalalok Archive, Gallery & 2026 Schedule'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ id: 'schedule', type: 'section' })}
                className="cursor-pointer rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-lotus-600 transition-colors"
              >
                {isBn ? 'অনুষ্ঠানসূচি' : '2026 Schedule'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'publications', type: 'section' })}
                className="cursor-pointer rounded-full bg-lotus-50 px-5 py-2.5 text-xs sm:text-sm font-bold text-lotus-700 ring-1 ring-lotus-200 hover:bg-lotus-500 hover:text-white transition-colors"
              >
                {isBn ? 'স্মরণিকা আর্কাইভ' : 'Publications'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'video-gallery', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-red-700 ring-1 ring-red-700/20 hover:bg-red-50 transition-colors"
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
