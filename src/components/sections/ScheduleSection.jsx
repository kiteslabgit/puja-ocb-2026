import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SCHEDULE_CONTENT } from '../../data/siteContent';
import { downloadPujaCalendar } from '../../utils/calendar';
import { formatDigits } from '../../utils/format';
import { SectionHeader } from '../common/LotusMotif';

export function ScheduleSection() {
  const { lang, t, isBn } = useLanguage();
  const [dayFilter, setDayFilter] = useState('all');

  const visibleEvents =
    dayFilter === 'all'
      ? SCHEDULE_CONTENT.events
      : SCHEDULE_CONTENT.events.filter((ev) => ev.day === dayFilter);

  return (
    <section id="schedule" className="relative py-20 sm:py-24 bg-red-50/55">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(SCHEDULE_CONTENT.eyebrow)}
          title={t(SCHEDULE_CONTENT.title)}
          subtitle={t(SCHEDULE_CONTENT.subtitle)}
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Column: Shukla Panchami Tithi + Special Coupon Notice */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Shukla Panchami Tithi Almanac Card */}
            <div className="overflow-hidden rounded-3xl bg-crimson-mesh text-white shadow-xl ring-1 ring-red-800">
              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  {t(SCHEDULE_CONTENT.tithiCard.heading)}
                </p>

                <div className="mt-4">
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {t(SCHEDULE_CONTENT.tithiCard.bengaliDate)}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-amber-200">
                    {t(SCHEDULE_CONTENT.tithiCard.gregorianDate)}
                  </p>
                </div>

                <dl className="mt-6 space-y-3 border-t border-white/20 pt-5">
                  {SCHEDULE_CONTENT.tithiCard.details.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl bg-red-900/40 px-4 py-2.5 ring-1 ring-amber-300/15"
                    >
                      <dt className="text-xs font-medium text-amber-50/85">{t(row.label)}</dt>
                      <dd className="text-xs sm:text-sm font-bold text-white">{t(row.value)}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={downloadPujaCalendar}
                  className="mt-6 w-full cursor-pointer inline-flex items-center justify-center rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-red-950 shadow-md hover:bg-amber-200 transition-colors"
                >
                  {t(SCHEDULE_CONTENT.addToCalendar)}
                </button>
              </div>
            </div>

            {/* Special Coupon Notice Card */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-amber-100/60 p-6 sm:p-7 ring-1 ring-amber-300/80 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                {t(SCHEDULE_CONTENT.specialNotice.label)}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-red-700">
                {t(SCHEDULE_CONTENT.specialNotice.title)}
              </h3>
              <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-red-950/85 font-medium">
                {t(SCHEDULE_CONTENT.specialNotice.text)}
              </p>
              <p className="mt-4 pt-3 border-t border-amber-200/90 text-xs font-bold text-amber-800">
                {t(SCHEDULE_CONTENT.specialNotice.windowNote)}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Day Filter + Complete 8-Item Schedule */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-start gap-3 mb-6">
              <div
                role="tablist"
                aria-label={isBn ? 'অনুষ্ঠানসূচি দিন অনুযায়ী দেখুন' : 'Filter Puja Schedule by Day'}
                className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-red-700/12"
              >
                {SCHEDULE_CONTENT.filters.map((f) => {
                  const active = dayFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDayFilter(f.id)}
                      className={`cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                        active
                          ? 'bg-red-700 text-white shadow-sm'
                          : 'text-red-800 hover:bg-amber-50 hover:text-amber-800'
                      }`}
                    >
                      {t(f.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event List (Clean typographic layout, no icons or badge clutter) */}
            <div className="space-y-4">
              {visibleEvents.map((ev, idx) => (
                <article
                  key={ev.id}
                  className={`group relative rounded-2xl bg-white p-5 sm:p-6 transition-all duration-200 ring-1 ${
                    ev.highlight
                      ? 'ring-amber-300 shadow-[0_10px_30px_rgba(217,119,6,0.10)]'
                      : 'ring-red-700/10 shadow-sm hover:ring-amber-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    {/* Time & Stacked Date Column */}
                    <div className="sm:w-44 shrink-0">
                      <div
                        className={`inline-block rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold ${
                          ev.highlight
                            ? 'bg-amber-300 text-red-950 ring-1 ring-amber-400/80 shadow-sm'
                            : 'bg-red-700 text-white'
                        }`}
                      >
                        {t(ev.time)}
                      </div>
                      <div className="mt-2 space-y-0.5 text-xs font-semibold text-slate-600 leading-snug">
                        <p>{t(ev.gregorianDate)}</p>
                        <p className="text-amber-800">{t(ev.bengaliDate)}</p>
                      </div>
                    </div>

                    {/* Ceremony Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold mb-1">
                        <span className="text-red-700 uppercase tracking-wider">
                          {formatDigits(String(idx + 1).padStart(2, '0'), lang)} · {t(ev.category)}
                        </span>
                        {ev.couponRequired && (
                          <span className="text-amber-800 font-bold">
                            — {isBn ? 'সৌজন্য কুপন প্রযোজ্য' : 'Coupon Required'}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-red-700 group-hover:text-amber-800 transition-colors">
                        {t(ev.title)}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {t(ev.description)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
