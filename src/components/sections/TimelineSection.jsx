import { useLanguage } from '../../context/LanguageContext';
import { RESOURCES, TIMELINE_CONTENT } from '../../data/siteContent';
import { LotusIcon, SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function TimelineSection() {
  const { t, isBn } = useLanguage();

  return (
    <section id="timeline" className="relative py-20 sm:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(TIMELINE_CONTENT.eyebrow)}
          title={t(TIMELINE_CONTENT.title)}
          subtitle={t(TIMELINE_CONTENT.subtitle)}
        />

        {/* Quick Year Navigation Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-navy-900/10 py-3">
          {TIMELINE_CONTENT.milestones.map((m) => (
            <a
              key={m.yearEn}
              href={`#milestone-${m.yearEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className={`text-xs sm:text-sm font-bold transition-colors ${
                m.isCurrent
                  ? 'text-lotus-600'
                  : 'text-navy-800 hover:text-lotus-600'
              }`}
            >
              {isBn ? m.yearBn : m.yearEn}
            </a>
          ))}
        </div>

        {/* Vertical Yearly Timeline with Large Pink Lotus Pointers */}
        <div className="relative mt-16">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-lotus-500 via-lotus-400/60 to-lotus-200/50"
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
                  {/* Large Symmetrical Pink Lotus Pointer */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-6 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform ${
                      item.isCurrent
                        ? 'bg-lotus-500 ring-4 ring-lotus-100'
                        : 'bg-lotus-50 ring-2 ring-lotus-400'
                    }`}
                  >
                    <LotusIcon
                      className="w-8 h-6"
                      color={item.isCurrent ? '#FFFFFF' : '#DF568C'}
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
                          ? 'bg-navy-mesh text-white ring-navy-800 shadow-xl'
                          : 'bg-white text-navy-900 ring-navy-900/10 shadow-sm hover:ring-lotus-300 hover:shadow-md'
                      }`}
                    >
                      {item.photo && (
                        <div className="relative h-44 w-full overflow-hidden bg-navy-950">
                          <ResilientImage
                            src={item.photo}
                            fallback={RESOURCES.heroArtFallback}
                            alt={t(item.title)}
                            className="h-full w-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 ${
                              item.isCurrent
                                ? 'bg-gradient-to-t from-navy-950/75 via-transparent to-transparent'
                                : 'bg-gradient-to-t from-navy-950/35 via-transparent to-transparent'
                            }`}
                          />
                        </div>
                      )}

                      <div className="p-6 sm:p-7">
                        <p
                          className={`text-xs font-bold uppercase tracking-[0.16em] ${
                            item.isCurrent ? 'text-lotus-300' : 'text-lotus-700'
                          }`}
                        >
                          {isBn ? item.yearBn : item.yearEn} · {t(item.tag)}
                        </p>

                        <h3
                          className={`mt-2.5 text-lg sm:text-xl font-bold leading-snug ${
                            item.isCurrent ? 'text-white' : 'text-navy-900'
                          }`}
                        >
                          {t(item.title)}
                        </h3>

                        <p
                          className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                            item.isCurrent ? 'text-navy-100/85' : 'text-slate-600'
                          }`}
                        >
                          {t(item.description)}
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
