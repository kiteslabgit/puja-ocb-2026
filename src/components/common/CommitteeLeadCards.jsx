import { useLanguage } from '../../context/LanguageContext';
import { COMMITTEE_CONTENT } from '../../data/siteContent';

/**
 * Shared 3-card leadership portrait grid featuring a clean, light Lotus Pink
 * studio background with zero distracting motifs behind the portraits.
 */
export function CommitteeLeadCards() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-7">
      {COMMITTEE_CONTENT.homeFeatured.map((member) => (
        <article
          key={member.id}
          className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-lotus-200/80 hover:ring-lotus-400 hover:shadow-xl transition-all duration-300"
        >
          {/* Clean Light Lotus Pink Studio Portrait Stage */}
          <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-lotus-50 via-lotus-100/85 to-lotus-200/60">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.78) 0%, rgba(253, 235, 242, 0.30) 58%, rgba(223, 86, 140, 0.10) 100%)',
              }}
            />

            <img
              src={member.photo}
              alt={t(member.name)}
              loading="lazy"
              className="relative z-10 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>

          {/* Symmetrical Card Footer Typography */}
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center bg-white border-t border-lotus-200/70">
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-navy-900 to-lotus-500 mb-4" />
            <h3 className="text-lg font-bold text-navy-900 leading-snug">
              {t(member.name)}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm font-bold text-lotus-700 leading-relaxed">
              {t(member.role)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {t(member.org)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
