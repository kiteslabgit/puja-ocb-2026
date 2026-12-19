import { useLanguage } from '../../context/LanguageContext';
import { COMMITTEE_CONTENT } from '../../data/siteContent';

/**
 * Shared 3-card leadership portrait grid featuring a clean, warm light amber
 * studio background with zero distracting motifs behind the portraits.
 */
export function CommitteeLeadCards() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-7">
      {COMMITTEE_CONTENT.homeFeatured.map((member) => (
        <article
          key={member.id}
          className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 hover:ring-red-700/30 hover:shadow-lg transition-all duration-300"
        >
          {/* Clean Light Warm Ivory Studio Portrait Stage */}
          <div className="relative aspect-square w-full overflow-hidden bg-amber-50">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 251, 235, 0.45) 60%, rgba(180, 83, 9, 0.08) 100%)',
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
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center bg-white border-t border-slate-200/80">
            <div className="h-1 w-10 rounded-full bg-red-700 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 leading-snug">
              {t(member.name)}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm font-semibold text-amber-700 leading-relaxed">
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
