import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { GALLERY_CONTENT } from '../../data/siteContent';
import { formatDigits } from '../../utils/format';
import { SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function MediaGallerySection({ onOpenPhotoGalleryPage }) {
  const { lang, t, isBn } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered =
    activeCategory === 'all'
      ? GALLERY_CONTENT.items
      : GALLERY_CONTENT.items.filter((item) => item.category === activeCategory);

  const items = filtered.slice(0, 6);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(GALLERY_CONTENT.eyebrow)}
          title={t(GALLERY_CONTENT.title)}
          subtitle={t(GALLERY_CONTENT.subtitle)}
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {GALLERY_CONTENT.categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIdx(null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                  active
                    ? 'bg-red-700 text-white border-red-700 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                }`}
              >
                {t(cat.label)}
              </button>
            );
          })}
        </div>

        {/* Balanced 3x2 Responsive Photography Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group cursor-pointer relative overflow-hidden rounded-3xl bg-slate-900 text-left shadow-md ring-1 ring-slate-200 aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-red-700"
            >
              <ResilientImage
                src={item.src}
                fallback={item.fallback}
                alt={t(item.title)}
                style={{ objectPosition: item.objectPosition || '50% 20%' }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Industry-standard expand affordance revealed on hover/focus */}
              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/60 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity backdrop-blur-sm">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="text-sm font-semibold text-red-100 mb-1">
                  {t(item.year)}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {t(item.title)}
                </h3>
                <p className="mt-1 text-sm text-white/80 line-clamp-2">
                  {t(item.caption)}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Dedicated Annual Photo Gallery Page CTA */}
        {onOpenPhotoGalleryPage && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={onOpenPhotoGalleryPage}
              className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-red-700 px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:bg-red-800 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 focus-visible:ring-offset-2"
            >
              <span>{t(GALLERY_CONTENT.viewPageCta)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/92 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-red-700 ring-1 ring-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5 text-white">
              <span className="text-sm font-semibold text-red-100">
                {formatDigits(lightboxIdx + 1, lang)} / {formatDigits(items.length, lang)} ·{' '}
                {t(activePhoto.year)}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close lightbox'}
                className="cursor-pointer inline-flex h-9 w-9 aspect-square items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-red-700 active:scale-95 transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-slate-900 flex items-center justify-center max-h-[68vh] overflow-hidden">
              <ResilientImage
                src={activePhoto.src}
                fallback={activePhoto.fallback}
                alt={t(activePhoto.title)}
                className="max-h-[68vh] w-auto object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i - 1 + items.length) % items.length)}
                    aria-label={isBn ? 'আগের ছবি' : 'Previous photo'}
                    className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 aspect-square items-center justify-center rounded-full bg-red-800/85 text-white border border-white/25 hover:bg-red-700 active:scale-95 transition-all duration-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % items.length)}
                    aria-label={isBn ? 'পরের ছবি' : 'Next photo'}
                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 aspect-square items-center justify-center rounded-full bg-red-800/85 text-white border border-white/25 hover:bg-red-700 active:scale-95 transition-all duration-200"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-red-700 text-white border-t border-white/15">
              <h3 className="text-lg font-bold">{t(activePhoto.title)}</h3>
              <p className="mt-1.5 text-sm text-white/85 leading-relaxed">
                {t(activePhoto.caption)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
