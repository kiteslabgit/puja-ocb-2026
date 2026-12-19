import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMMITTEE_CONTENT } from '../../data/siteContent';
import { CommitteeLeadCards } from '../common/CommitteeLeadCards';
import { LotusSectionWatermark, SectionHeader } from '../common/LotusMotif';

export function CommitteeSection({ onOpenCommitteePage }) {
  const { t } = useLanguage();

  return (
    <section
      id="committee"
      className="relative py-20 sm:py-24 bg-gradient-to-b from-red-50 via-white to-red-50 overflow-hidden"
    >
      <LotusSectionWatermark />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(COMMITTEE_CONTENT.eyebrow)}
          title={t(COMMITTEE_CONTENT.homeTitle)}
          subtitle={t(COMMITTEE_CONTENT.homeSubtitle)}
        />

        {/* Home Page Featured 3 Cards with Warm Ivory Studio Backgrounds */}
        <div className="mt-14">
          <CommitteeLeadCards />
        </div>

        {/* Dedicated Executive Committee Page CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onOpenCommitteePage}
            className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-red-700 px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:bg-red-800 transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700/40 focus-visible:ring-offset-2"
          >
            <span>{t(COMMITTEE_CONTENT.viewFullCta)}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
