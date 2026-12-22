import { useLanguage } from '../../context/LanguageContext';
import { INVITATION_CONTENT, RESOURCES } from '../../data/siteContent';
import { LotusIcon, SectionHeader } from '../common/LotusMotif';

export function InvitationSection() {
  const { t, rt, isBn } = useLanguage();
  const paragraphs = rt(INVITATION_CONTENT.bodyParagraphs);

  const sectionTitle = isBn ? (
    <>
      <span className="whitespace-nowrap">অফিসার্স ক্লাব ঢাকা</span> আয়োজিত{' '}
      <span className="whitespace-nowrap">বাণী অর্চনা ১৪৩২</span>
    </>
  ) : (
    <>
      <span className="whitespace-nowrap">Officers Club Dhaka</span> Presents{' '}
      <span className="whitespace-nowrap">Bani Archana 1432</span>
    </>
  );

  return (
    <section id="invitation" className="relative py-20 sm:py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-lotus-lattice opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(INVITATION_CONTENT.eyebrow)}
          title={sectionTitle}
        />

        {/* Formal Ceremonial Invitation Card */}
        <div className="mt-12 relative rounded-[2rem] bg-white p-2 sm:p-3 shadow-[0_24px_70px_rgba(15,23,42,0.07)] ring-1 ring-slate-200">
          <div className="relative rounded-[1.5rem] border border-red-700/20 bg-gradient-to-b from-red-50/75 via-white to-white px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <span className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t-2 border-l-2 border-red-700/35 rounded-tl-lg" />
            <span className="pointer-events-none absolute top-4 right-4 h-7 w-7 border-t-2 border-r-2 border-red-700/35 rounded-tr-lg" />
            <span className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b-2 border-l-2 border-red-700/35 rounded-bl-lg" />
            <span className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b-2 border-r-2 border-red-700/35 rounded-br-lg" />

            {/* Top Emblem (Borderless) + Strictly Localized Invocation */}
            <div className="flex flex-col items-center text-center">
              <img
                src={RESOURCES.logoLocal}
                alt={isBn ? 'অফিসার্স ক্লাব ঢাকা প্রতীক' : 'Officers Club Dhaka Emblem'}
                className="h-16 sm:h-20 w-auto object-contain mb-5"
              />
              <p className="text-lg sm:text-xl font-bold text-red-700 tracking-wide">
                {t(INVITATION_CONTENT.invocation)}
              </p>
              <div className="mt-4 lotus-divider">
                <LotusIcon className="w-10 h-7 shrink-0" color="#B91C1C" />
              </div>
            </div>

            {/* Body Message */}
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <p className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                {t(INVITATION_CONTENT.salutation)}
              </p>
              <div className="space-y-4">
                {paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className={`text-base sm:text-lg leading-relaxed ${
                      index === paragraphs.length - 1
                        ? 'font-semibold text-red-700'
                        : 'text-slate-600'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            {/* Organizers */}
            <div>
              <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-red-700 mb-7">
                {t(INVITATION_CONTENT.hostsHeading)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {INVITATION_CONTENT.hosts.map((host, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white p-5 text-center ring-1 ring-slate-200 shadow-xs hover:shadow-md hover:ring-red-700/25 transition-all"
                  >
                    <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-red-700" />
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {t(host.name)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {rt(host.role)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
