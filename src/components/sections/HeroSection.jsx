import { Calendar, ChevronDown, MapPin, PlayCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { HERO_CONTENT, RESOURCES } from '../../data/siteContent';
import { LotusIcon } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function HeroSection() {
  const { t, isBn } = useLanguage();

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-navy-950 pt-24 pb-8"
    >
      {/* Background Photographic Canvas + Serene Navy-Lotus Atmospheric Veil */}
      <div className="absolute inset-0">
        <ResilientImage
          src={RESOURCES.heroArtFallback}
          fallback={RESOURCES.heroArtFallback}
          alt={t(HERO_CONTENT.headline)}
          loading="eager"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(6, 18, 41, 0.92) 0%, rgba(11, 31, 68, 0.80) 52%, rgba(28, 22, 54, 0.72) 100%)',
          }}
        />
        <div className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-lotus-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-navy-600/30 blur-3xl" />
      </div>

      {/* Main Content Split: Editorial Typography + Framed Official Puja Photo */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 my-auto py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns — Sacred Invocation Badge, Headlines, Badges & Icon CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Sacred Invocation Badge with Larger Pink Lotus */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md ring-1 ring-white/20 mb-6">
              <LotusIcon className="w-7 h-5 shrink-0" color="#EC7CA9" />
              <span className="text-sm font-semibold text-lotus-200 tracking-wide">
                {t(HERO_CONTENT.invocation)}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-lotus-300 mb-3">
              {t(HERO_CONTENT.eyebrow)}
            </p>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight ${
                isBn ? 'leading-[1.26]' : 'leading-[1.08]'
              }`}
            >
              {t(HERO_CONTENT.headline)}
              <span
                className={`block ${
                  isBn ? 'mt-3' : 'mt-2'
                } text-2xl sm:text-3xl lg:text-[2.1rem] font-medium text-lotus-200`}
              >
                {isBn
                  ? 'বাণী অর্চনা ১৪৩২ — অফিসার্স ক্লাব ঢাকা'
                  : 'Bani Archana 1432 · Officers Club Dhaka'}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-navy-100/90 leading-relaxed">
              {t(HERO_CONTENT.subheadline)}
            </p>

            {/* Date & Venue Badges with Icons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/12 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                <Calendar className="w-4 h-4 text-lotus-300 shrink-0" />
                <span>{t(HERO_CONTENT.dateLabel)}</span>
              </div>
              <a
                href="#footer-map"
                className="inline-flex items-center gap-2 rounded-xl bg-white/8 px-4 py-2.5 text-sm font-medium text-navy-100 ring-1 ring-white/15 hover:bg-white/15 transition-colors backdrop-blur-sm"
              >
                <MapPin className="w-4 h-4 text-lotus-300 shrink-0" />
                <span>{t(HERO_CONTENT.venueLabel)}</span>
              </a>
            </div>

            {/* Dual Icon CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lotus-500 px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_rgba(223,86,140,0.4)] hover:bg-lotus-400 transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{t(HERO_CONTENT.ctaPrimary)}</span>
              </a>
              <a
                href="#livestream"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-navy-900 shadow-lg hover:bg-lotus-50 transition-all hover:-translate-y-0.5"
              >
                <PlayCircle className="w-4 h-4 text-lotus-600 shrink-0" />
                <span>{t(HERO_CONTENT.ctaSecondary)}</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns — Framed Official Officers Club Puja Photograph */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-lotus-500/30 via-white/15 to-navy-600/30 blur-lg" />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-900/90 p-2.5 ring-1 ring-white/25 shadow-2xl">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-navy-950">
                  <ResilientImage
                    src={RESOURCES.flickrPhotos.heroMain}
                    fallback={RESOURCES.significanceArt}
                    alt={
                      isBn
                        ? 'অফিসার্স ক্লাব ঢাকা শ্রীশ্রী সরস্বতী পূজা প্রতিমা'
                        : 'Devi Shri Shri Saraswati at Officers Club Dhaka'
                    }
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Floating Shukla Panchami Tithi Quick Strip */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white/10 p-3 sm:p-4 backdrop-blur-md ring-1 ring-white/15">
          {HERO_CONTENT.quickTithi.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-navy-950/55 px-4 py-3 ring-1 ring-white/10"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-lotus-300">
                {t(item.label)}
              </p>
              <p className="mt-1 text-sm sm:text-base font-bold text-white">
                {t(item.value)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-center">
          <a
            href="#invitation"
            aria-label={isBn ? 'আমন্ত্রণপত্র পড়ুন' : 'Explore Invitation'}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/65 hover:text-lotus-200 transition-colors"
          >
            <span>{isBn ? 'আমন্ত্রণপত্র পড়ুন' : 'Explore Invitation'}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
