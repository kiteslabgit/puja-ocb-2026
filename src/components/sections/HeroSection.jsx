import { ChevronDown, PlayCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { HERO_CONTENT, RESOURCES } from '../../data/siteContent';
import { LotusIcon } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function HeroSection() {
  const { t, rt, isBn } = useLanguage();

  return (
    <section
      id="top"
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden bg-gradient-to-br from-red-800 via-red-700 to-red-950 pt-24 pb-8"
    >
      {/* Background Photographic Canvas + Seamless Navbar-to-Hero Crimson Gradient */}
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
              'linear-gradient(180deg, rgba(127, 29, 29, 0.72) 0%, rgba(153, 27, 27, 0.25) 18%, rgba(153, 27, 27, 0) 36%), linear-gradient(125deg, rgba(127, 29, 29, 0.90) 0%, rgba(185, 28, 28, 0.78) 48%, rgba(69, 10, 10, 0.88) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 24%, rgba(255, 255, 255, 0.13) 0%, transparent 46%), radial-gradient(circle at 14% 84%, rgba(69, 10, 10, 0.42) 0%, transparent 52%)',
          }}
        />
      </div>

      {/* Main Content Split: Centered Vertically for Full-Height Scaling on Larger Monitors */}
      <div className="relative z-10 mx-auto max-w-7xl w-full flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left 7 Columns — Centered Horizontally When Stacked on Smaller Screens, Left-Aligned on Desktop */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Sacred Invocation Badge with Larger White Lotus */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/12 px-4 py-2 backdrop-blur-md ring-1 ring-white/25 mb-6">
              <LotusIcon className="w-7 h-5 shrink-0" color="#FFFFFF" />
              <span className="text-sm font-semibold text-white tracking-wide">
                {t(HERO_CONTENT.invocation)}
              </span>
            </div>

            <p className="hero-eyebrow-tracking text-sm sm:text-base font-semibold capitalize text-red-50/95 mb-4">
              {isBn ? (
                <>
                  <span className="whitespace-nowrap">অফিসার্স ক্লাব ঢাকা</span> আয়োজিত{' '}
                  <span className="whitespace-nowrap">বাণী অর্চনা ১৪৩২</span>
                </>
              ) : (
                <>
                  <span className="whitespace-nowrap">Officers Club Dhaka</span> Presents{' '}
                  <span className="whitespace-nowrap">Bani Archana 1432</span>
                </>
              )}
            </p>

            <h1
              className={`hero-title-shimmer whitespace-nowrap py-1 font-bold tracking-tight ${
                isBn
                  ? 'text-[clamp(1.38rem,5.8vw,2.25rem)] sm:text-5xl lg:text-6xl leading-[1.28]'
                  : 'text-[clamp(1.75rem,7vw,2.25rem)] sm:text-5xl lg:text-6xl leading-[1.08]'
              }`}
            >
              {rt(HERO_CONTENT.headline)}
            </h1>

            <p className="mt-6 mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed">
              {rt(HERO_CONTENT.subheadline)}
            </p>

            {/* Dual Icon CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-red-700 shadow-lg hover:bg-red-50 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-red-800"
              >
                <Sparkles className="w-4 h-4 text-red-700 shrink-0" />
                <span>{t(HERO_CONTENT.ctaPrimary)}</span>
              </a>
              <a
                href="#livestream"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-800/75 px-7 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/35 shadow-lg hover:bg-red-800 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-red-800"
              >
                <PlayCircle className="w-4 h-4 text-white shrink-0" />
                <span>{t(HERO_CONTENT.ctaSecondary)}</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns — Graphically Enhanced Devi Saraswati Hero Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:block">
            <div className="relative w-full mx-auto max-w-md sm:max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.25rem] opacity-70 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(254, 226, 226, 0.24) 0%, rgba(185, 28, 28, 0.28) 48%, transparent 76%)',
                }}
              />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-white/20 via-red-800/75 to-red-950/90 p-2 ring-1 ring-white/25 shadow-[0_24px_70px_rgba(69,10,10,0.55)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-red-950">
                  <ResilientImage
                    src={RESOURCES.heroMurti}
                    fallback={RESOURCES.flickrPhotos.heroMain}
                    alt={
                      isBn
                        ? 'অফিসার্স ক্লাব ঢাকা শ্রীশ্রী সরস্বতী পূজা প্রতিমা'
                        : 'Devi Shri Shri Saraswati at Officers Club Dhaka'
                    }
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Floating Shukla Panchami Tithi Quick Strip (4 Rows on Mobile, 2x2 Tablet, 4 Columns Desktop) */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white/10 p-3 sm:p-4 backdrop-blur-md ring-1 ring-white/20">
          {HERO_CONTENT.quickTithi.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-red-950/55 px-4 py-3.5 ring-1 ring-white/15 text-center lg:text-left"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-red-50/85">
                {t(item.label)}
              </p>
              <p className="mt-1 text-sm sm:text-base font-bold text-white">
                {t(item.value)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="#invitation"
            aria-label={isBn ? 'আমন্ত্রণপত্র' : 'Invitation'}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white transition-colors"
          >
            <span>{isBn ? 'আমন্ত্রণপত্র' : 'Invitation'}</span>
            <ChevronDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
