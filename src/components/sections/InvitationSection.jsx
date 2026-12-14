import { useLanguage } from '../../context/LanguageContext';
import { INVITATION_CONTENT, RESOURCES } from '../../data/siteContent';
import { LotusIcon, SectionHeader } from '../common/LotusMotif';

export function InvitationSection() {
  const { lang, t, isBn } = useLanguage();
  const paragraphs = INVITATION_CONTENT.bodyParagraphs[lang];

  return (
    <section id="invitation" className="relative py-20 sm:py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-lotus-lattice opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(INVITATION_CONTENT.eyebrow)}
          title={t(INVITATION_CONTENT.title)}
        />

        {/* Formal Ceremonial Invitation Card */}
        <div className="mt-12 relative rounded-[2rem] bg-white p-2 sm:p-3 shadow-[0_24px_70px_rgba(11,31,68,0.09)] ring-1 ring-navy-900/10">
          <div className="relative rounded-[1.5rem] border border-lotus-300/60 bg-gradient-to-b from-lotus-50/40 via-white to-navy-50/35 px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <span className="pointer-events-none absolute top-4 left-4 h-7 w-7 border-t-2 border-l-2 border-lotus-400/70 rounded-tl-lg" />
            <span className="pointer-events-none absolute top-4 right-4 h-7 w-7 border-t-2 border-r-2 border-lotus-400/70 rounded-tr-lg" />
            <span className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b-2 border-l-2 border-lotus-400/70 rounded-bl-lg" />
            <span className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b-2 border-r-2 border-lotus-400/70 rounded-br-lg" />

            {/* Top Emblem (Borderless) + Strictly Localized Invocation */}
            <div className="flex flex-col items-center text-center">
              <img
                src={RESOURCES.logoLocal}
                alt={isBn ? 'অফিসার্স ক্লাব ঢাকা প্রতীক' : 'Officers Club Dhaka Emblem'}
                className="h-16 sm:h-20 w-auto object-contain mb-5"
              />
              <p className="text-lg sm:text-xl font-bold text-lotus-700 tracking-wide">
                {t(INVITATION_CONTENT.invocation)}
              </p>
              <div className="mt-4 lotus-divider">
                <LotusIcon className="w-10 h-7 shrink-0" color="#DF568C" />
              </div>
            </div>

            {/* Body Message */}
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <p className="text-lg sm:text-xl font-bold text-navy-900 mb-4">
                {t(INVITATION_CONTENT.salutation)}
              </p>
              <div className="space-y-4">
                {paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className={`text-base sm:text-lg leading-relaxed ${
                      index === paragraphs.length - 1
                        ? 'font-semibold text-navy-900'
                        : 'text-slate-700'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-navy-900/15 to-transparent" />

            {/* Organizers */}
            <div>
              <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-lotus-700 mb-7">
                {t(INVITATION_CONTENT.hostsHeading)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {INVITATION_CONTENT.hosts.map((host, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/95 p-5 text-center ring-1 ring-navy-900/8 shadow-sm hover:shadow-md hover:ring-lotus-300/80 transition-all"
                  >
                    <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-navy-800 to-lotus-500" />
                    <h3 className="text-base font-bold text-navy-900 leading-snug">
                      {t(host.name)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                      {t(host.role)}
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
