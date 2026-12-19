import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MEDIA_CONTENT, RESOURCES } from '../../data/siteContent';
import { SectionHeader } from '../common/LotusMotif';

export function InTheMediaSection() {
  const { lang, t, isBn } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState(null);

  const getLogoSrc = (article) => {
    if (!article?.logo) return RESOURCES.logoLocal;
    return article.logo[lang] ?? article.logo.en;
  };

  return (
    <section id="media" className="relative py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(MEDIA_CONTENT.eyebrow)}
          title={t(MEDIA_CONTENT.title)}
          subtitle={t(MEDIA_CONTENT.subtitle)}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MEDIA_CONTENT.articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 shadow-sm ring-1 ring-red-700/12 hover:ring-amber-400 hover:shadow-lg transition-all"
            >
              <div>
                {/* Media House Masthead Logo + Category Row */}
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-amber-200/80">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-12 shrink-0 items-center justify-center rounded-xl bg-white px-3 py-2 ring-1 ring-red-700/12 shadow-xs ${
                        article.logoType === 'wide' ? 'w-40 sm:w-44' : 'w-16'
                      }`}
                    >
                      <img
                        src={getLogoSrc(article)}
                        alt={t(article.outlet)}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-red-700 truncate">
                        {t(article.outlet)}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        {t(article.date)}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-xs font-semibold text-amber-800 text-right">
                    {t(article.category)}
                  </span>
                </div>

                <h3 className="mt-4 text-lg sm:text-xl font-bold text-red-700 leading-snug group-hover:text-amber-800 transition-colors">
                  {t(article.headline)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {t(article.excerpt)}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-amber-200/80">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-sm font-bold text-red-700 hover:text-amber-800 transition-colors"
                >
                  <span>{isBn ? 'বিস্তারিত সংবাদ পড়ুন' : 'Read Press Summary'}</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-700" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Press Summary Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(selectedArticle.headline)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/85 backdrop-blur-md p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-red-700/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 bg-red-700 px-6 py-4 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 shrink-0 items-center justify-center rounded-lg bg-white/95 px-2.5 py-1 shadow-sm">
                  <img
                    src={getLogoSrc(selectedArticle)}
                    alt={t(selectedArticle.outlet)}
                    className="max-h-full max-w-[110px] object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-amber-200 truncate">
                  {t(selectedArticle.outlet)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close press summary'}
                className="cursor-pointer inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-amber-300 hover:text-red-950 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                {t(selectedArticle.date)} · {t(selectedArticle.category)}
              </p>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-red-700 leading-snug">
                {t(selectedArticle.headline)}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {t(selectedArticle.fullSummary)}
              </p>
              <div className="mt-6 pt-5 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={RESOURCES.ocdWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-800 hover:text-red-700"
                >
                  <span>{isBn ? 'অফিসার্স ক্লাব ওয়েবসাইট' : 'Officers Club Dhaka Portal'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="cursor-pointer rounded-full bg-red-700 px-5 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                >
                  {isBn ? 'বন্ধ করুন' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
