import { useLanguage } from '../../context/LanguageContext';
import { DISCUSSION_CONTENT } from '../../data/siteContent';
import { SectionHeader } from '../common/LotusMotif';

export function DiscussionSection() {
  const { t } = useLanguage();

  return (
    <section id="discussion" className="relative py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(DISCUSSION_CONTENT.eyebrow)}
          title={t(DISCUSSION_CONTENT.title)}
          subtitle={t(DISCUSSION_CONTENT.subtitle)}
        />

        {/* Tier 1: Chief Guest & Presided By */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-3xl bg-navy-mesh p-7 sm:p-8 text-white shadow-xl ring-1 ring-navy-800">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lotus-300">
              {t(DISCUSSION_CONTENT.chiefGuest.roleLabel)}
            </p>
            <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-bold leading-snug text-white">
              {t(DISCUSSION_CONTENT.chiefGuest.name)}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-lotus-200 leading-relaxed">
              {t(DISCUSSION_CONTENT.chiefGuest.designation)}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-50 via-white to-lotus-50/70 p-7 sm:p-8 shadow-lg ring-1 ring-navy-900/12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lotus-700">
              {t(DISCUSSION_CONTENT.chairperson.roleLabel)}
            </p>
            <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-bold leading-snug text-navy-900">
              {t(DISCUSSION_CONTENT.chairperson.name)}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(DISCUSSION_CONTENT.chairperson.designation)}
            </p>
          </div>
        </div>

        {/* Tier 2: Special Guests */}
        <div className="mt-12">
          <div className="flex items-center gap-4 mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-navy-900">
              {t(DISCUSSION_CONTENT.specialGuestsTitle)}
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-navy-900/15 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DISCUSSION_CONTENT.specialGuests.map((guest, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-6 ring-1 ring-navy-900/10 shadow-sm hover:ring-lotus-400/70 hover:shadow-md transition-all"
              >
                <h4 className="text-lg sm:text-xl font-bold text-navy-900">
                  {t(guest.name)}
                </h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {t(guest.designation)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 3: Guests of Honor */}
        <div className="mt-12">
          <div className="flex items-center gap-4 mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-navy-900">
              {t(DISCUSSION_CONTENT.guestsOfHonorTitle)}
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-navy-900/15 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DISCUSSION_CONTENT.guestsOfHonor.map((envoy, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl bg-navy-50/70 p-6 ring-1 ring-navy-900/10 hover:bg-white hover:ring-lotus-300 hover:shadow-md transition-all"
              >
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-navy-900 leading-snug">
                    {t(envoy.name)}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {t(envoy.designation)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 4: Ceremonial Addresses */}
        <div className="mt-12">
          <div className="flex items-center gap-4 mb-5">
            <h3 className="text-lg sm:text-xl font-bold text-navy-900">
              {t(DISCUSSION_CONTENT.addressesTitle)}
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-navy-900/15 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DISCUSSION_CONTENT.addresses.map((speaker, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-l-4 border-lotus-500 bg-white p-5 sm:p-6 shadow-sm ring-1 ring-navy-900/8"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-lotus-700">
                  {t(speaker.role)}
                </p>
                <h4 className="mt-2 text-base sm:text-lg font-bold text-navy-900">
                  {t(speaker.name)}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t(speaker.designation)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
