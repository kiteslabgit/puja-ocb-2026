import { useLanguage } from '../../context/LanguageContext';
import { RESOURCES, SIGNIFICANCE_CONTENT } from '../../data/siteContent';
import { formatDigits } from '../../utils/format';
import { SectionHeader } from '../common/LotusMotif';
import { ResilientImage } from '../common/ResilientImage';

export function SignificanceSection() {
  const { lang, t, isBn } = useLanguage();
  const paragraphs = SIGNIFICANCE_CONTENT.storyParagraphs[lang];

  return (
    <section id="significance" className="relative py-20 sm:py-24 bg-lotus-50/45 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Visual Story Image (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-lotus-300/35 to-navy-800/20 blur-xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-2.5 shadow-xl ring-1 ring-navy-900/10">
                <div className="overflow-hidden rounded-[1.25rem] bg-lotus-50/40">
                  <ResilientImage
                    src={RESOURCES.flickrPhotos.ceremonySix}
                    fallback={RESOURCES.significanceArt}
                    alt={
                      isBn
                        ? 'জ্ঞানের আলোয় উদ্ভাসিত দেবী সরস্বতী — অফিসার্স ক্লাব ঢাকা'
                        : 'The Eternal Radiance of Devi Saraswati — Officers Club Dhaka'
                    }
                    className="block w-full h-auto object-contain"
                  />
                </div>
                <div className="px-4 py-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-lotus-700">
                    {isBn ? 'মাঘ শুক্লাপঞ্চমী' : 'Magh Shukla Panchami'}
                  </p>
                  <p className="text-sm font-semibold text-navy-900 mt-0.5">
                    {isBn
                      ? 'বিদ্যা, বিনয় ও শিল্পকলার পুণ্য আরাধনা'
                      : 'Sacred Worship of Wisdom, Humility & the Arts'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy (7 cols) */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={t(SIGNIFICANCE_CONTENT.eyebrow)}
              title={t(SIGNIFICANCE_CONTENT.title)}
              align="left"
            />

            <p className="mt-6 text-lg font-semibold leading-relaxed text-navy-900">
              {t(SIGNIFICANCE_CONTENT.lead)}
            </p>

            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Sacred Iconography Pillars (Clean typographic editorial style) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNIFICANCE_CONTENT.symbols.map((sym, idx) => (
            <div
              key={sym.key}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/8 border-t-2 border-lotus-400 hover:shadow-md transition-all"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-lotus-600">
                {formatDigits(String(idx + 1).padStart(2, '0'), lang)}
              </p>
              <h3 className="mt-3 text-lg font-bold text-navy-900">
                {t(sym.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(sym.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
