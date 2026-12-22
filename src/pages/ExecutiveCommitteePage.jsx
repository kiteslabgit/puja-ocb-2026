import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMMITTEE_CONTENT, RESOURCES } from '../data/siteContent';
import { CommitteeLeadCards } from '../components/common/CommitteeLeadCards';
import { LotusSectionWatermark, SectionHeader, SectionLotusBadge } from '../components/common/LotusMotif';
import { ResilientImage } from '../components/common/ResilientImage';

function PatronMonogram({ initials }) {
  return (
    <div
      className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-red-700 ring-4 ring-red-200 text-white shadow-sm"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 96 96"
        className="absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <circle cx="48" cy="34" r="16" fill="#FEE2E2" />
        <path d="M18 88C18 69 31 58 48 58C65 58 78 69 78 88" fill="#FEE2E2" />
      </svg>
      <span className="relative text-lg font-bold tracking-wider">{initials}</span>
    </div>
  );
}

export function ExecutiveCommitteePage({ onNavigate }) {
  const { t, rt, isBn } = useLanguage();
  const [groupFilter, setGroupFilter] = useState('all');
  const [query, setQuery] = useState('');

  const visibleRoster = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMITTEE_CONTENT.fullRoster.filter((row) => {
      if (groupFilter !== 'all' && row.group !== groupFilter) return false;
      if (!q) return true;
      const haystack = [
        row.name.en,
        row.name.bn,
        row.designation.en,
        row.designation.bn,
        row.memberNo.en,
        row.memberNo.bn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [groupFilter, query]);

  return (
    <div>
      {/* Dedicated Page Hero Banner (Seamless under shared Navbar, centered content) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-800 via-red-700 to-red-950 pt-32 sm:pt-36 pb-20 sm:pb-24 text-white">
        <div className="pointer-events-none absolute inset-0">
          <ResilientImage
            src={RESOURCES.heroArtFallback}
            fallback={RESOURCES.heroArtFallback}
            alt=""
            aria-hidden="true"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(127, 29, 29, 0.72) 0%, rgba(153, 27, 27, 0.25) 22%, rgba(153, 27, 27, 0) 42%), linear-gradient(125deg, rgba(127, 29, 29, 0.90) 0%, rgba(185, 28, 28, 0.80) 50%, rgba(69, 10, 10, 0.90) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.13) 0%, transparent 48%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <SectionLotusBadge light />

          <h1
            className={`font-bold tracking-tight text-white ${
              isBn ? 'leading-[1.3]' : 'leading-[1.16]'
            }`}
          >
            <span className="block whitespace-nowrap text-3xl sm:text-5xl">
              {rt(COMMITTEE_CONTENT.pageTitleOrg)}
            </span>
            <span
              className={`block mt-1.5 ${
                isBn
                  ? 'whitespace-nowrap text-[clamp(1.4rem,6vw,2.25rem)] sm:text-4xl lg:text-5xl'
                  : 'text-2xl sm:text-4xl lg:text-5xl'
              }`}
            >
              {rt(COMMITTEE_CONTENT.pageTitle)}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg text-white/90 leading-relaxed">
            {rt(COMMITTEE_CONTENT.pageSubtitle)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#committee-roster"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50 active:scale-[0.98] transition-all duration-200 shadow-md"
            >
              {isBn ? 'পূর্ণাঙ্গ সদস্য তালিকা (২১)' : 'Full Member Roster (21)'}
            </a>
            <a
              href="#club-patrons"
              className="rounded-full bg-red-800/75 px-6 py-2.5 text-sm font-bold text-white border border-white/30 hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
            >
              {t(COMMITTEE_CONTENT.patronsLabel)}
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Officers Club Dhaka Executive Patrons & Leadership Cards */}
      <section
        id="club-patrons"
        className="relative py-20 sm:py-24 bg-gradient-to-b from-red-50 via-white to-red-50 overflow-hidden"
      >
        <LotusSectionWatermark />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(COMMITTEE_CONTENT.eyebrow)}
            title={t(COMMITTEE_CONTENT.patronsLabel)}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {COMMITTEE_CONTENT.clubExecutive.map((patron, idx) => (
              <article
                key={idx}
                className="flex flex-col sm:flex-row items-center gap-5 rounded-3xl bg-white p-7 text-center sm:text-left shadow-xs ring-1 ring-slate-200 hover:ring-red-700/25 transition-all"
              >
                <PatronMonogram initials={t(patron.initials)} />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {t(patron.name)}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-red-700">
                    {t(patron.role)}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {t(patron.org)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Puja Udjapon Sub-Committee Leadership Portrait Cards */}
          <div className="mt-16 pt-14 border-t border-red-700/15">
            <SectionHeader
              eyebrow={t(COMMITTEE_CONTENT.eyebrow)}
              title={t(COMMITTEE_CONTENT.leadershipLabel)}
            />
            <div className="mt-12">
              <CommitteeLeadCards />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Full 21-Member Puja Udjapon Sub-Committee (2024–2026) Directory */}
      <section id="committee-roster" className="py-20 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(COMMITTEE_CONTENT.eyebrow)}
            title={t(COMMITTEE_CONTENT.rosterLabel)}
          />

          {/* Filter & Search Toolbar */}
          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl bg-white p-3.5 shadow-xs border border-slate-200">
            <div className="flex flex-wrap gap-2">
              {COMMITTEE_CONTENT.rosterFilters.map((f) => {
                const active = groupFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setGroupFilter(f.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold border transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 ${
                      active
                        ? 'bg-red-700 text-white border-red-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20'
                    }`}
                  >
                    {t(f.label)}
                  </button>
                );
              })}
            </div>

            <div className="relative md:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(COMMITTEE_CONTENT.rosterSearchPlaceholder)}
                aria-label={t(COMMITTEE_CONTENT.rosterSearchPlaceholder)}
                className="w-full rounded-full bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-red-700 focus:ring-2 focus:ring-red-700/20 transition-all"
              />
            </div>
          </div>

          {/* Complete 21-Member Directory Table */}
          <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-xs ring-1 ring-slate-200">
            {visibleRoster.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-base font-semibold text-slate-900">
                  {isBn
                    ? 'আপনার অনুসন্ধানের সাথে কোনো সদস্য মেলেনি।'
                    : 'No committee members matched your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGroupFilter('all');
                    setQuery('');
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-red-700 px-5 py-2 text-sm font-bold text-white hover:bg-red-800 transition-colors"
                >
                  {isBn ? 'সকল সদস্য দেখুন' : 'Reset Filters'}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-red-700 text-white text-sm uppercase tracking-wider">
                      <th className="py-4 px-5 font-bold w-20">{isBn ? 'ক্রম' : 'No.'}</th>
                      <th className="py-4 px-5 font-bold">{isBn ? 'নাম' : 'Name'}</th>
                      <th className="py-4 px-5 font-bold">{isBn ? 'পদবি' : 'Position'}</th>
                      <th className="py-4 px-5 font-bold text-right">
                        {isBn ? 'সদস্য নং' : 'Member No.'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {visibleRoster.map((row) => {
                      const isOfficeBearer = row.group === 'leadership';
                      return (
                        <tr
                          key={row.sl.en}
                          className={`transition-colors ${
                            isOfficeBearer
                              ? 'bg-red-50/75 hover:bg-red-50'
                              : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-4 px-5 font-bold text-red-700">
                            {t(row.sl)}
                          </td>
                          <td className="py-4 px-5 font-bold text-slate-900">
                            {t(row.name)}
                          </td>
                          <td
                            className={`py-4 px-5 font-semibold ${
                              isOfficeBearer ? 'text-red-700' : 'text-slate-600'
                            }`}
                          >
                            {t(row.designation)}
                          </td>
                          <td className="py-4 px-5 font-semibold text-slate-600 text-right tabular-nums">
                            {t(row.memberNo)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Functional Working Wings */}
      <section id="working-wings" className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(COMMITTEE_CONTENT.eyebrow)}
            title={t(COMMITTEE_CONTENT.subcommitteesLabel)}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMMITTEE_CONTENT.portfolios.map((wing, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200 border-t-2 border-red-700 hover:bg-white hover:shadow-md transition-all"
              >
                <p className="text-sm font-bold tracking-[0.18em] text-red-700">
                  {t(wing.code)}
                </p>
                <h3 className="mt-2.5 text-base font-bold text-slate-900 leading-snug">
                  {t(wing.title)}
                </h3>
                <p className="text-sm font-semibold text-red-700 mt-1">
                  {t(wing.lead)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {t(wing.scope)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Cross-Navigation Strip */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-xs ring-1 ring-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-red-700">
                {isBn ? 'আরও অন্বেষণ করুন' : 'Continue Exploring'}
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900">
                {isBn
                  ? 'অনুষ্ঠানসূচি, ঐতিহ্য এবং মঙ্গলালোক স্মরণিকা দেখুন'
                  : 'Explore the 2026 Schedule, Heritage Timeline & Publications'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ id: 'schedule', type: 'section' })}
                className="cursor-pointer rounded-full bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'অনুষ্ঠানসূচি' : '2026 Schedule'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'heritage-timeline', type: 'page' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-bold text-red-700 border border-red-700/25 hover:bg-red-50 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'ঐতিহ্য ও ইতিহাস' : 'Heritage & Timeline'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ id: 'publications', type: 'section' })}
                className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-700 border border-slate-200 hover:bg-red-50 hover:text-red-700 hover:border-red-700/20 active:scale-[0.98] transition-all duration-200"
              >
                {isBn ? 'স্মরণিকা' : 'Publications'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
