import { ArrowUp, Copyright, SquareArrowUpRightExit } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FOOTER_CONTENT, RESOURCES, SITE_META } from '../../data/siteContent';
import { BrandCrest } from '../common/BrandCrest';
import { ResilientImage } from '../common/ResilientImage';

export function Footer({ onNavigate }) {
  const { t, rt, isBn } = useLanguage();
  const addressLines = rt(FOOTER_CONTENT.addressLines);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(item);
    }
  };

  return (
    <footer
      id="footer-map"
      className="relative bg-gradient-to-br from-red-800 via-red-700 to-red-950 text-white border-t-4 border-red-800 overflow-hidden"
    >
      {/* Consistent Lotus-Themed Background Reflected Along Y-Axis with Layered Crimson Gradient */}
      <div className="pointer-events-none absolute inset-0">
        <ResilientImage
          src={RESOURCES.heroArtFallback}
          fallback={RESOURCES.heroArtFallback}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom opacity-20 -scale-x-100"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(69, 10, 10, 0.94) 0%, rgba(185, 28, 28, 0.88) 48%, rgba(153, 27, 27, 0.96) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 15%, rgba(255, 255, 255, 0.11) 0%, transparent 45%), radial-gradient(circle at 84% 85%, rgba(69, 10, 10, 0.45) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Brand Identity Row */}
        <div className="flex items-center gap-3.5 pb-8 mb-8 border-b border-white/15">
          <BrandCrest alt={t(SITE_META.brandSub)} surface="dark" size="lg" />
          <div>
            <h2
              className={`text-xl font-bold text-white ${
                isBn ? 'leading-[1.32]' : 'leading-tight'
              }`}
            >
              {t(SITE_META.brandTitle)}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-red-50 whitespace-nowrap mt-0.5">
              {t(SITE_META.brandSub)}
            </p>
          </div>
        </div>

        {/* Vertically Leveled 3-Column Grid with Map Aligned to the Right Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Column 1 (4 cols): Unified Venue & Address + Official External Links Card */}
          <div className="lg:col-span-4">
            <div className="h-full flex flex-col justify-between rounded-3xl bg-red-950/55 backdrop-blur-sm p-6 ring-1 ring-white/15">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-red-50/85 mb-2.5">
                  {t(FOOTER_CONTENT.venueTitle)}
                </p>
                <address className="not-italic text-sm text-white/90 space-y-1">
                  {addressLines.map((line, i) => (
                    <p key={i} className={i === 0 ? 'text-base font-bold text-white' : ''}>
                      {line}
                    </p>
                  ))}
                </address>
              </div>

              {/* Clean Text External Links Inside Box Border (No Underline) */}
              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-semibold">
                <a
                  href={RESOURCES.ocdWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
                >
                  <span>{t(FOOTER_CONTENT.socialLabels.website)}</span>
                  <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={RESOURCES.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
                >
                  <span>{t(FOOTER_CONTENT.socialLabels.youtube)}</span>
                  <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={RESOURCES.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
                >
                  <span>{t(FOOTER_CONTENT.socialLabels.facebook)}</span>
                  <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 (3 cols): Complete Portal Navigation Links */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm font-medium h-full content-between">
              {SITE_META.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.type === 'page' ? `/${item.id}` : `#${item.id}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (5 cols): Frameless Google Map Aligned to Right Column */}
          <div className="lg:col-span-5 lg:justify-self-end w-full">
            <div className="h-64 lg:h-full min-h-[15rem] w-full overflow-hidden rounded-3xl bg-red-950/65 ring-1 ring-white/20 shadow-2xl">
              <iframe
                title={t(FOOTER_CONTENT.mapTitle)}
                src={RESOURCES.venueCoords.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Invocation Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-semibold text-red-50/90 text-center sm:text-left">
            {rt(FOOTER_CONTENT.copyrightPrefix)}{' '}
            <Copyright
              className="inline-block w-3.5 h-3.5 align-[-0.14em]"
              strokeWidth={2.15}
              aria-hidden="true"
            />
            <span className="sr-only">{isBn ? 'কপিরাইট' : 'Copyright'}</span>{' '}
            {rt(FOOTER_CONTENT.copyrightHolder)}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-red-50/90">
              {t(FOOTER_CONTENT.invocation)}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={isBn ? 'উপরে ফিরে যান' : 'Back to top'}
              className="cursor-pointer inline-flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-white/15 text-white border border-white/25 hover:bg-white hover:text-red-700 hover:border-white active:scale-95 transition-all duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
