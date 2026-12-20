import { ArrowUp, SquareArrowUpRightExit } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FOOTER_CONTENT, RESOURCES, SITE_META } from '../../data/siteContent';
import { BrandCrest } from '../common/BrandCrest';
import { ResilientImage } from '../common/ResilientImage';

export function Footer({ onNavigate }) {
  const { lang, t, isBn } = useLanguage();
  const addressLines = FOOTER_CONTENT.addressLines[lang];
  const visitorNotes = FOOTER_CONTENT.visitorNotes[lang];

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
      {/* Consistent Lotus-Themed Background with Layered Crimson Gradient */}
      <div className="pointer-events-none absolute inset-0">
        <ResilientImage
          src={RESOURCES.heroArtFallback}
          fallback={RESOURCES.heroArtFallback}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom opacity-20"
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Main 12-Column Grid with Map Explicitly Aligned to the Right Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column (4 cols): Branding, Address & Official Links */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <BrandCrest alt={t(SITE_META.brandSub)} surface="dark" size="lg" />
              <div>
                <h2
                  className={`text-xl font-bold text-white ${
                    isBn ? 'leading-[1.32]' : 'leading-tight'
                  }`}
                >
                  {t(SITE_META.brandTitle)}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-red-50 mt-0.5">
                  {t(SITE_META.brandSub)}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/85">
              {t(FOOTER_CONTENT.about)}
            </p>

            <div className="rounded-2xl bg-red-950/55 backdrop-blur-sm p-4 ring-1 ring-white/15">
              <p className="text-sm font-bold uppercase tracking-wider text-red-50/85 mb-2">
                {t(FOOTER_CONTENT.venueTitle)}
              </p>
              <address className="not-italic text-sm text-white/90 space-y-0.5">
                {addressLines.map((line, i) => (
                  <p key={i} className={i === 0 ? 'text-base font-bold text-white' : ''}>
                    {line}
                  </p>
                ))}
              </address>
            </div>

            {/* Clean Text External Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-semibold">
              <a
                href={RESOURCES.ocdWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors underline underline-offset-4 decoration-white/35"
              >
                <span>{t(FOOTER_CONTENT.socialLabels.website)}</span>
                <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={RESOURCES.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors underline underline-offset-4 decoration-white/35"
              >
                <span>{t(FOOTER_CONTENT.socialLabels.youtube)}</span>
                <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={RESOURCES.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors underline underline-offset-4 decoration-white/35"
              >
                <span>{t(FOOTER_CONTENT.socialLabels.facebook)}</span>
                <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Middle Column (3 cols): Quick Links & Devotee Notes */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-red-50/85 mb-4">
                {t(FOOTER_CONTENT.quickLinksTitle)}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium">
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

            <div className="pt-4 border-t border-white/15">
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-red-50/85 mb-3">
                {t(FOOTER_CONTENT.visitorNoteTitle)}
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-white/85">
                {visitorNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-white/75 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Map Aligned to Right Column */}
          <div className="lg:col-span-5 lg:justify-self-end w-full">
            <div className="overflow-hidden rounded-3xl bg-red-950/65 backdrop-blur-md ring-1 ring-white/20 shadow-2xl">
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15">
                <h3 className="text-sm font-bold text-white">
                  {t(FOOTER_CONTENT.mapTitle)}
                </h3>
                <span className="text-[11px] font-semibold text-red-50/85">
                  {t(FOOTER_CONTENT.coordinates)}
                </span>
              </div>

              <div className="relative h-64 sm:h-72 w-full bg-red-950">
                <iframe
                  title={t(FOOTER_CONTENT.mapTitle)}
                  src={RESOURCES.venueCoords.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-red-950/75">
                <span className="text-sm text-white/85">
                  {isBn ? '২৬ বেইলি রোড, রমনা, ঢাকা-১০০০' : '26 Baily Road, Ramna, Dhaka-1000'}
                </span>
                <a
                  href={RESOURCES.venueCoords.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-red-700 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
                >
                  <span>{t(FOOTER_CONTENT.directionsCta)}</span>
                  <SquareArrowUpRightExit className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Invocation Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/80 text-center sm:text-left">
            {t(FOOTER_CONTENT.copyright)}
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
