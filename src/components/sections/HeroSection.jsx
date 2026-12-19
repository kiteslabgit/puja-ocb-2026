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
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden bg-gradient-to-br from-red-800 via-red-700 to-red-950 pt-24 pb-8"
    >
      {/* Background Photographic Canvas + Layered Crimson Editorial Gradient */}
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
              'linear-gradient(125deg, rgba(69, 10, 10, 0.90) 0%, rgba(185, 28, 28, 0.82) 48%, rgba(153, 27, 27, 0.92) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 22%, rgba(255, 255, 255, 0.14) 0%, transparent 46%), radial-gradient(circle at 14% 84%, rgba(69, 10, 10, 0.45) 0%, transparent 52%)',
          }}
        />
      </div>

      {/* Main Content Split: Centered Vertically for Full-Height Scaling on Larger Monitors */}
      <div className="relative z-10 mx-auto max-w-7xl w-full flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left 7 Columns — Sacred Invocation Badge, Headlines, Badges & Icon CTAs */}
          <div className="lg:col-span-7 text-left">
            {/* Sacred Invocation Badge with Larger White Lotus */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/12 px-4 py-2 backdrop-blur-md ring-1 ring-white/25 mb-6">
              <LotusIcon className="w-7 h-5 shrink-0" color="#FFFFFF" />
              <span className="text-sm font-semibold text-white tracking-wide">
                {t(HERO_CONTENT.invocation)}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-red-50/90 mb-3">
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
                } text-2xl sm:text-3xl lg:text-[2.1rem] font-medium text-red-50`}
              >
                {isBn
                  ? 'বাণী অর্চনা ১৪৩২ — অফিসার্স ক্লাব ঢাকা'
                  : 'Bani Archana 1432 · Officers Club Dhaka'}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed">
              {t(HERO_CONTENT.subheadline)}
            </p>

            {/* Date & Venue Badges with Icons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/12 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
                <Calendar className="w-4 h-4 text-red-50 shrink-0" />
                <span>{t(HERO_CONTENT.dateLabel)}</span>
              </div>
              <a
                href="#footer-map"
                className="inline-flex items-center gap-2 rounded-xl bg-red-950/45 px-4 py-2.5 text-sm font-medium text-white/95 ring-1 ring-white/20 hover:bg-red-950/65 transition-colors backdrop-blur-sm"
              >
                <MapPin className="w-4 h-4 text-red-50 shrink-0" />
                <span>{t(HERO_CONTENT.venueLabel)}</span>
              </a>
            </div>

            {/* Dual Icon CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-red-700 shadow-lg hover:bg-red-50 transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-red-700 shrink-0" />
                <span>{t(HERO_CONTENT.ctaPrimary)}</span>
              </a>
              <a
                href="#livestream"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-800/75 px-7 py-3.5 text-sm sm:text-base font-semibold text-white ring-1 ring-white/35 shadow-lg hover:bg-red-800 transition-all hover:-translate-y-0.5 backdrop-blur-sm"
              >
                <PlayCircle className="w-4 h-4 text-white shrink-0" />
                <span>{t(HERO_CONTENT.ctaSecondary)}</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns — Framed Official Officers Club Puja Photograph */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-white/20 via-red-800/75 to-red-950/85 p-2.5 ring-1 ring-white/25 shadow-2xl">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-red-950">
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white/10 p-3 sm:p-4 backdrop-blur-md ring-1 ring-white/20">
          {HERO_CONTENT.quickTithi.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-red-950/55 px-4 py-3 ring-1 ring-white/15"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-red-50/85">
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
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white transition-colors"
          >
            <span>{isBn ? 'আমন্ত্রণপত্র পড়ুন' : 'Explore Invitation'}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
