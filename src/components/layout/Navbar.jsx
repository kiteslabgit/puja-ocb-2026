import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FOOTER_CONTENT, RESOURCES, SITE_META } from '../../data/siteContent';
import { BrandCrest } from '../common/BrandCrest';

const PRIMARY_DESKTOP_IDS = new Set([
  'invitation',
  'schedule',
  'livestream',
  'mantras',
  'heritage-timeline',
  'publications',
]);

export function Navbar({ currentPage, onNavigate }) {
  const { lang, setLang, t, isBn } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const allNavItems = SITE_META.navItems;
  const primaryDesktopItems = allNavItems.filter((item) => PRIMARY_DESKTOP_IDS.has(item.id));
  const secondaryDesktopItems = allNavItems.filter((item) => !PRIMARY_DESKTOP_IDS.has(item.id));

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    setMoreOpen(false);
    onNavigate(item);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.06)] border-b border-slate-200'
          : 'bg-gradient-to-r from-red-800/95 via-red-700/95 to-red-800/95 backdrop-blur-md border-b border-white/15'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 xl:gap-6">
          {/* Left Zone: Brand Crest & Identity */}
          <div className="flex items-center justify-start shrink-0">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, { id: 'top', type: 'section' })}
              className="flex items-center gap-3 group shrink-0 focus:outline-none"
              aria-label={t(SITE_META.brandTitle)}
            >
              <BrandCrest
                alt={t(SITE_META.brandSub)}
                surface={scrolled ? 'light' : 'dark'}
                size="md"
              />
              <div className={isBn ? 'leading-snug' : 'leading-tight'}>
                <div
                  className={`text-sm sm:text-base font-bold tracking-tight whitespace-nowrap transition-colors ${
                    scrolled ? 'text-red-700' : 'text-white'
                  }`}
                >
                  {t(SITE_META.brandTitle)}
                </div>
                <div
                  className={`text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors ${
                    scrolled ? 'text-slate-600' : 'text-red-50/90'
                  }`}
                >
                  {t(SITE_META.brandSub)}
                </div>
              </div>
            </a>
          </div>

          {/* Center Zone: Symmetrically Centered Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center justify-center gap-1"
            aria-label="Primary Navigation"
          >
            {primaryDesktopItems.map((item) => {
              const isActivePage = item.type === 'page' && currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.type === 'page' ? `/${item.id}` : `#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={`whitespace-nowrap px-3 2xl:px-3.5 py-2 text-[13px] font-semibold rounded-full transition-colors ${
                    isActivePage
                      ? scrolled
                        ? 'text-red-700 bg-red-50 ring-1 ring-red-700/20'
                        : 'text-white bg-white/15 ring-1 ring-white/25'
                      : scrolled
                        ? 'text-slate-700 hover:text-red-700 hover:bg-red-50'
                        : 'text-white/90 hover:text-white hover:bg-white/12'
                  }`}
                >
                  {t(item.label)}
                </a>
              );
            })}

            {/* Secondary Sections Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`cursor-pointer whitespace-nowrap inline-flex items-center gap-1 px-3 2xl:px-3.5 py-2 text-[13px] font-semibold rounded-full transition-colors ${
                  scrolled
                    ? 'text-slate-700 hover:text-red-700 hover:bg-red-50'
                    : 'text-white/90 hover:text-white hover:bg-white/12'
                }`}
              >
                <span>{isBn ? 'আরও' : 'More'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2.5 w-56 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200"
                >
                  {secondaryDesktopItems.map((item) => {
                    const isActivePage = item.type === 'page' && currentPage === item.id;
                    return (
                      <a
                        key={item.id}
                        role="menuitem"
                        href={item.type === 'page' ? `/${item.id}` : `#${item.id}`}
                        onClick={(e) => handleLinkClick(e, item)}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          isActivePage
                            ? 'bg-red-50 text-red-700'
                            : 'text-slate-700 hover:bg-red-50 hover:text-red-700'
                        }`}
                      >
                        {t(item.label)}
                      </a>
                    );
                  })}
                  <div className="my-1.5 h-px bg-slate-200" />
                  <a
                    role="menuitem"
                    href="#footer-map"
                    onClick={(e) => {
                      e.preventDefault();
                      setMoreOpen(false);
                      document.getElementById('footer-map')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block rounded-xl px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50 transition-colors"
                  >
                    {isBn ? 'অবস্থান ও মানচিত্র' : 'Venue & Map'}
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Right Zone: Symmetrical Language Switcher & Mobile Menu Toggle */}
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={isBn ? 'ভাষা নির্বাচন' : 'Language Switcher'}
              className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold ${
                scrolled
                  ? 'bg-slate-100 ring-1 ring-slate-200'
                  : 'bg-red-800/75 ring-1 ring-white/25 backdrop-blur-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-all ${
                  lang === 'en'
                    ? scrolled
                      ? 'bg-red-700 text-white shadow-sm'
                      : 'bg-white text-red-700 shadow-sm'
                    : scrolled
                      ? 'text-slate-700 hover:text-red-700'
                      : 'text-white/85 hover:text-white'
                }`}
                aria-pressed={lang === 'en'}
              >
                {isBn ? 'ইংরেজি' : 'English'}
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-all ${
                  lang === 'bn'
                    ? scrolled
                      ? 'bg-red-700 text-white shadow-sm'
                      : 'bg-white text-red-700 shadow-sm'
                    : scrolled
                      ? 'text-slate-700 hover:text-red-700'
                      : 'text-white/85 hover:text-white'
                }`}
                aria-pressed={lang === 'bn'}
              >
                {isBn ? 'বাংলা' : 'Bengali'}
              </button>
            </div>

            {/* Mobile & Tablet Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen
                  ? isBn
                    ? 'মেনু বন্ধ করুন'
                    : 'Close navigation menu'
                  : isBn
                    ? 'মেনু খুলুন'
                    : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              className={`xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-red-50 text-red-700 ring-1 ring-red-700/20 hover:bg-red-700 hover:text-white'
                  : 'bg-white/15 text-white ring-1 ring-white/25 hover:bg-white hover:text-red-700'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-2xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {allNavItems.map((item) => {
                const isActivePage = item.type === 'page' && currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.type === 'page' ? `/${item.id}` : `#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-center transition-colors ${
                      isActivePage
                        ? 'bg-red-700 text-white'
                        : 'text-slate-700 bg-slate-50 hover:bg-red-50 hover:text-red-700'
                    }`}
                  >
                    {t(item.label)}
                  </a>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <a
                href={RESOURCES.ocdWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-red-700 hover:text-red-800"
              >
                {t(FOOTER_CONTENT.socialLabels.website)}
              </a>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <a
                  href={RESOURCES.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-red-700"
                >
                  {t(FOOTER_CONTENT.socialLabels.facebook)}
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={RESOURCES.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-red-700"
                >
                  {t(FOOTER_CONTENT.socialLabels.youtube)}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
