import { ArrowUp, ExternalLink } from 'lucide-react';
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
      className="relative bg-navy-950 text-white border-t-4 border-lotus-500 overflow-hidden"
    >
      {/* Consistent Lotus-Themed Background */}
      <div className="pointer-events-none absolute inset-0">
        <ResilientImage
          src={RESOURCES.heroArtFallback}
          fallback={RESOURCES.heroArtFallback}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-bottom opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(6, 18, 41, 0.94) 0%, rgba(11, 31, 68, 0.88) 50%, rgba(44, 21, 56, 0.86) 100%)',
          }}
        />
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-lotus-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-lotus-400/15 blur-3xl" />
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
                  className={`text-lg font-bold text-white ${
                    isBn ? 'leading-[1.32]' : 'leading-tight'
                  }`}
                >
                  {t(SITE_META.brandTitle)}
                </h2>
                <p className="text-xs font-semibold text-lotus-300 mt-0.5">
                  {t(SITE_META.brandSub)}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-navy-100/85">
              {t(FOOTER_CONTENT.about)}
            </p>

            <div className="rounded-2xl bg-navy-950/60 backdrop-blur-sm p-4 ring-1 ring-white/15">
              <p className="text-xs font-bold uppercase tracking-wider text-lotus-300 mb-2">
                {t(FOOTER_CONTENT.venueTitle)}
              </p>
              <address className="not-italic text-sm text-navy-100/90 space-y-0.5">
                {addressLines.map((line, i) => (
                  <p key={i} className={i === 0 ? 'font-bold text-white' : ''}>
                    {line}
                  </p>
                ))}
              </address>
            </div>

            {/* Clean Text External Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold">
              <a
                href={RESOURCES.ocdWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-lotus-300 transition-colors underline underline-offset-4 decoration-white/30"
              >
                {t(FOOTER_CONTENT.socialLabels.website)}
              </a>
              <a
                href={RESOURCES.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-lotus-300 transition-colors underline underline-offset-4 decoration-white/30"
              >
                {t(FOOTER_CONTENT.socialLabels.youtube)}
              </a>
              <a
                href={RESOURCES.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-lotus-300 transition-colors underline underline-offset-4 decoration-white/30"
              >
                {t(FOOTER_CONTENT.socialLabels.facebook)}
              </a>
            </div>
          </div>

          {/* Middle Column (3 cols): Quick Links & Devotee Notes */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-lotus-300 mb-4">
                {t(FOOTER_CONTENT.quickLinksTitle)}
              </h3>
              <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-sm">
                {SITE_META.navItems.slice(0, 8).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.type === 'page' ? `/${item.id}` : `#${item.id}`}
                      onClick={(e) => handleNavClick(e, item)}
                      className="text-navy-100/85 hover:text-lotus-300 transition-colors"
                    >
                      {t(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/15">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-lotus-300 mb-3">
                {t(FOOTER_CONTENT.visitorNoteTitle)}
              </h3>
              <ul className="space-y-2 text-xs leading-relaxed text-navy-100/85">
                {visitorNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-lotus-400 shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Map Aligned to Right Column */}
          <div className="lg:col-span-5 lg:justify-self-end w-full">
            <div className="overflow-hidden rounded-3xl bg-navy-950/75 backdrop-blur-md ring-1 ring-white/20 shadow-2xl">
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
                <h3 className="text-sm font-bold text-white">
                  {t(FOOTER_CONTENT.mapTitle)}
                </h3>
                <span className="text-[11px] font-semibold text-lotus-200">
                  {t(FOOTER_CONTENT.coordinates)}
                </span>
              </div>

              <div className="relative h-64 sm:h-72 w-full bg-navy-950">
                <iframe
                  title={t(FOOTER_CONTENT.mapTitle)}
                  src={RESOURCES.venueCoords.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-navy-950/75">
                <span className="text-xs text-navy-100/85">
                  {isBn ? '২৬ বেইলি রোড, রমনা, ঢাকা-১০০০' : '26 Baily Road, Ramna, Dhaka-1000'}
                </span>
                <a
                  href={RESOURCES.venueCoords.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-lotus-500 px-4 py-1.5 text-xs font-bold text-white hover:bg-lotus-400 transition-colors"
                >
                  <span>{t(FOOTER_CONTENT.directionsCta)}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Invocation Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-100/80 text-center sm:text-left">
            {t(FOOTER_CONTENT.copyright)}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-lotus-200">
              {t(FOOTER_CONTENT.invocation)}
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={isBn ? 'উপরে ফিরে যান' : 'Back to top'}
              className="cursor-pointer inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white ring-1 ring-white/20 hover:bg-lotus-500 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
