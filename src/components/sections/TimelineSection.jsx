import { useLanguage } from '../../context/LanguageContext';
import { RESOURCES, TIMELINE_CONTENT } from '../../data/siteContent';
import { LotusIcon, SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function TimelineSection() {
  const { t, rt, isBn } = useLanguage();

  return (
    <section id="timeline" className="relative py-20 sm:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(TIMELINE_CONTENT.eyebrow)}
          title={t(TIMELINE_CONTENT.title)}
          subtitle={t(TIMELINE_CONTENT.subtitle)}
        />

        {/* Quick Year Navigation Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-slate-200 py-3">
          {TIMELINE_CONTENT.milestones.map((m) => (
            <a
              key={m.yearEn}
              href={`#milestone-${m.yearEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className={`text-sm font-bold transition-colors ${
                m.isCurrent
                  ? 'text-red-700'
                  : 'text-slate-600 hover:text-red-700'
              }`}
            >
              {isBn ? m.yearBn : m.yearEn}
            </a>
          ))}
        </div>

        {/* Vertical Yearly Timeline with Large Golden Lotus Pointers */}
        <div className="relative mt-16">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-red-700 via-red-700/35 to-slate-200"
          />

          <ol className="space-y-12 md:space-y-14">
            {TIMELINE_CONTENT.milestones.map((item, idx) => {
              const isRightOnDesktop = idx % 2 === 1;
              const anchorId = `milestone-${item.yearEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <li
                  key={item.yearEn}
                  id={anchorId}
                  className="relative flex flex-col md:flex-row md:items-center scroll-mt-28"
                >
                  {/* Large Symmetrical Crimson Lotus Pointer */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform ${
                      item.isCurrent
                        ? 'bg-red-700 ring-4 ring-red-200'
                        : 'bg-red-50 ring-2 ring-red-700/35'
                    }`}
                  >
                    <LotusIcon
                      className="w-8 h-6"
                      color={item.isCurrent ? '#FFFFFF' : '#B91C1C'}
                    />
                  </div>

                  {/* Card Slot */}
                  <div
                    className={`pl-16 md:pl-0 md:w-1/2 ${
                      isRightOnDesktop
                        ? 'md:ml-auto md:pl-14'
                        : 'md:mr-auto md:pr-14 md:text-right'
                    }`}
                  >
                    <article
                      className={`overflow-hidden rounded-3xl transition-all ring-1 ${
                        item.isCurrent
                          ? 'bg-crimson-mesh text-white ring-red-800 shadow-xl'
                          : 'bg-white text-slate-900 ring-slate-200 shadow-xs hover:ring-red-700/25 hover:shadow-md'
                      }`}
                    >
                      {item.photo && (
                        <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                          <ResilientImage
                            src={item.photo}
                            fallback={RESOURCES.heroArtFallback}
                            alt={t(item.title)}
                            style={{ objectPosition: item.objectPosition || '50% 15%' }}
                            className="h-full w-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 ${
                              item.isCurrent
                                ? 'bg-gradient-to-t from-red-950/75 via-transparent to-transparent'
                                : 'bg-gradient-to-t from-slate-900/35 via-transparent to-transparent'
                            }`}
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-7">
                        <p
                          className={`text-sm font-bold uppercase tracking-[0.16em] ${
                            item.isCurrent ? 'text-red-100' : 'text-red-700'
                          }`}
                        >
                          {isBn ? item.yearBn : item.yearEn} · {t(item.tag)}
                        </p>

                        <h3
                          className={`mt-2.5 text-lg sm:text-xl font-bold leading-snug ${
                            item.isCurrent ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {rt(item.title)}
                        </h3>

                        <p
                          className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                            item.isCurrent ? 'text-white/85' : 'text-slate-600'
                          }`}
                        >
                          {rt(item.description)}
                        </p>
                      </div>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
