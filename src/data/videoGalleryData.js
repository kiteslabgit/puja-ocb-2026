const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

const MONTHS_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const MONTHS_BN = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];

function toBnDigits(str) {
  return String(str).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function formatPublishDate(isoDate) {
  const [year, monthStr, dayStr] = isoDate.split('-');
  const monthIdx = Number(monthStr) - 1;
  const day = Number(dayStr);
  return {
    en: `${String(day).padStart(2, '0')} ${MONTHS_EN[monthIdx]} ${year}`,
    bn: `${toBnDigits(day)} ${MONTHS_BN[monthIdx]} ${toBnDigits(year)}`,
  };
}

function buildVideo({ id, category, publishDate, duration, titleEn, titleBn, yearKey }) {
  const resolvedYear = yearKey ?? publishDate.slice(0, 4);
  const bengaliYearMap = {
    2026: { en: '2026 · 1432', bn: '২০২৬ · ১৪৩২' },
    2025: { en: '2025 · 1431', bn: '২০২৫ · ১৪৩১' },
    2024: { en: '2024 · 1430', bn: '২০২৪ · ১৪৩০' },
  };
  return {
    id,
    youtubeId: id,
    yearKey: resolvedYear,
    yearLabel: bengaliYearMap[resolvedYear] ?? { en: resolvedYear, bn: toBnDigits(resolvedYear) },
    category,
    publishDateIso: publishDate,
    publishDate: formatPublishDate(publishDate),
    duration: {
      en: duration,
      bn: toBnDigits(duration),
    },
    title: {
      en: titleEn,
      bn: titleBn,
    },
    url: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

export const VIDEO_GALLERY_META = {
  channel: {
    name: {
      en: 'Officers Club Puja',
      bn: 'অফিসার্স ক্লাব পূজা',
    },
    handle: {
      en: '@OfficersClubPuja',
      bn: 'অফিসার্স ক্লাব পূজা চ্যানেল',
    },
    channelId: 'UCgfaG0QPxjTfa_b13PX1kJQ',
    url: 'https://www.youtube.com/channel/UCgfaG0QPxjTfa_b13PX1kJQ/videos',
  },
  eyebrow: {
    en: 'Video Gallery · Bani Archana 1432',
    bn: 'ভিডিও গ্যালারি · বাণী অর্চনা ১৪৩২',
  },
  title: {
    en: 'Saraswati Puja 2026 Video Archive',
    bn: 'সরস্বতী পূজা ২০২৬ ভিডিও গ্যালারি',
  },
  subtitle: {
    en: 'Watch the 12-part full event coverage series and 15 musical and cultural performances from Officers Club Dhaka.',
    bn: 'অফিসার্স ক্লাব ঢাকা প্রাঙ্গণের ১২ পর্বের পূর্ণাঙ্গ অনুষ্ঠান ধারাবাহিক এবং ১৫টি সংগীত ও সাংস্কৃতিক পরিবেশনা উপভোগ করুন।',
  },
  pageTitle: {
    en: 'Annual Video Gallery Archive',
    bn: 'বার্ষিক ভিডিও গ্যালারি আর্কাইভ',
  },
  pageSubtitle: {
    en: 'Explore the complete annual video recordings of Bani Archana at Officers Club Dhaka — featuring all 27 indexed 2026 / 1432 videos alongside earlier broadcast archives.',
    bn: 'অফিসার্স ক্লাব ঢাকায় বাণী অর্চনার বর্ষভিত্তিক ভিডিও সংরক্ষণ — ২০২৬ / ১৪৩২ সালের ২৭টি পূর্ণাঙ্গ ভিডিও ও পূর্ববর্তী বর্ষসমূহের সম্প্রচার আর্কাইভ।',
  },
  viewPageCta: {
    en: 'Explore Annual Video Gallery',
    bn: 'বার্ষিক ভিডিও গ্যালারি দেখুন',
  },
  allYearsLabel: {
    en: 'All Years',
    bn: 'সকল বর্ষ',
  },
  editions: [
    {
      id: '2026',
      yearLabel: { en: '2026', bn: '২০২৬' },
      bengaliYear: { en: '1432 Bangabda', bn: '১৪৩২ বঙ্গাব্দ' },
      dateLabel: { en: '23 January 2026 · 09 Magh 1432', bn: '২৩ জানুয়ারি ২০২৬ · ০৯ মাঘ ১৪৩২' },
      title: {
        en: 'Bani Archana 1432 — Complete Event & Cultural Series',
        bn: 'বাণী অর্চনা ১৪৩২ — পূর্ণাঙ্গ অনুষ্ঠান ও সাংস্কৃতিক ধারাবাহিক',
      },
      summary: {
        en: 'All 27 indexed videos from Saraswati Puja 2026: 12 full event coverage episodes and 15 classical, devotional, and contemporary musical performances.',
        bn: 'সরস্বতী পূজা ২০২৬-এর ২৭টি সংরক্ষিত ভিডিও — ১২ পর্বের পূর্ণাঙ্গ অনুষ্ঠান ধারাবাহিক এবং ১৫টি ভক্তিমূলক ও আধুনিক সংগীত পরিবেশনা।',
      },
      hasEmbeddedVideos: true,
    },
    {
      id: '2025',
      yearLabel: { en: '2025', bn: '২০২৫' },
      bengaliYear: { en: '1431 Bangabda', bn: '১৪৩১ বঙ্গাব্দ' },
      dateLabel: { en: 'February 2025 · Magh 1431', bn: 'ফেব্রুয়ারি ২০২৫ · মাঘ ১৪৩১' },
      title: {
        en: 'Bani Archana 1431 — Official Broadcast Archive',
        bn: 'বাণী অর্চনা ১৪৩১ — অফিসিয়াল সম্প্রচার আর্কাইভ',
      },
      summary: {
        en: 'Morning Pushpanjali, Mangal Pradeep lighting, Mangalalok 1431 unveiling, and evening recitals archived on the official Officers Club Puja YouTube channel.',
        bn: 'প্রাতঃকালীন পুষ্পাঞ্জলি, মঙ্গল প্রদীপ প্রজ্বলন, মঙ্গলালোক ১৪৩১ উন্মোচন ও সাংস্কৃতিক সন্ধ্যার ধারণকৃত ভিডিও অফিসিয়াল ইউটিউব চ্যানেলে সংরক্ষিত রয়েছে।',
      },
      hasEmbeddedVideos: false,
    },
    {
      id: '2024',
      yearLabel: { en: '2024', bn: '২০২৪' },
      bengaliYear: { en: '1430 Bangabda', bn: '১৪৩০ বঙ্গাব্দ' },
      dateLabel: { en: '14 February 2024 · 01 Falgun 1430', bn: '১৪ ফেব্রুয়ারি ২০২৪ · ০১ ফাল্গুন ১৪৩০' },
      title: {
        en: 'Bani Archana 1430 — Basant Panchami Broadcasts',
        bn: 'বাণী অর্চনা ১৪৩০ — বসন্তপঞ্চমী সম্প্রচার আর্কাইভ',
      },
      summary: {
        en: 'Highlights from the Pohela Falgun and Basant Panchami confluence celebration archived on the Officers Club Puja channel.',
        bn: 'পহেলা ফাল্গুন ও শ্রীপঞ্চমীর যুগল উৎসবের সাংস্কৃতিক অনুষ্ঠান ও আলোচনাসভার ভিডিও অফিসার্স ক্লাব পূজা ইউটিউব চ্যানেলে উপলব্ধ।',
      },
      hasEmbeddedVideos: false,
    },
  ],
  searchPlaceholder: {
    en: 'Search by title, part, or date…',
    bn: 'শিরোনাম, পর্ব বা তারিখ দিয়ে খুঁজুন…',
  },
  categories: [
    {
      id: 'all',
      label: { en: 'All Videos', bn: 'সকল ভিডিও' },
      shortLabel: { en: 'All', bn: 'সকল' },
    },
    {
      id: 'coverage',
      label: {
        en: 'Full Event Coverage (Parts 1 – 12)',
        bn: 'পূর্ণাঙ্গ অনুষ্ঠান ধারাবাহিক (পর্ব ১ – ১২)',
      },
      shortLabel: {
        en: 'Event Coverage',
        bn: 'অনুষ্ঠান ধারাবাহিক',
      },
    },
    {
      id: 'performances',
      label: {
        en: 'Musical & Cultural Performances',
        bn: 'সংগীত ও সাংস্কৃতিক পরিবেশনা',
      },
      shortLabel: {
        en: 'Musical & Cultural',
        bn: 'সংগীত ও সাংস্কৃতিক',
      },
    },
  ],
};

export const VIDEO_GALLERY_ITEMS = [
  // Category 1: Full Event Coverage Series (Parts 1–12)
  buildVideo({
    id: '4cxjj_306DE',
    category: 'coverage',
    publishDate: '2026-03-01',
    duration: '10:03',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 1)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ১)',
  }),
  buildVideo({
    id: '5HPn-qQp3xw',
    category: 'coverage',
    publishDate: '2026-03-02',
    duration: '7:28',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 2)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ২)',
  }),
  buildVideo({
    id: 'TDKhPSP4Hnc',
    category: 'coverage',
    publishDate: '2026-03-04',
    duration: '6:45',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 3)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৩)',
  }),
  buildVideo({
    id: 'i4XoD0DNjE0',
    category: 'coverage',
    publishDate: '2026-03-05',
    duration: '8:53',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 4)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৪)',
  }),
  buildVideo({
    id: 'Ry9jals_v0U',
    category: 'coverage',
    publishDate: '2026-03-06',
    duration: '7:41',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 5)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৫)',
  }),
  buildVideo({
    id: '9FMmG0lUg9w',
    category: 'coverage',
    publishDate: '2026-03-07',
    duration: '9:27',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 6)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৬)',
  }),
  buildVideo({
    id: 'VnV0P3W0-lc',
    category: 'coverage',
    publishDate: '2026-03-07',
    duration: '7:16',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 7)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৭)',
  }),
  buildVideo({
    id: 'wk-kAt4f4Bw',
    category: 'coverage',
    publishDate: '2026-03-07',
    duration: '8:40',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 8)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৮)',
  }),
  buildVideo({
    id: 'CqQypraG3Cg',
    category: 'coverage',
    publishDate: '2026-03-07',
    duration: '10:20',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 9)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ৯)',
  }),
  buildVideo({
    id: '2Jp7xuS6zZI',
    category: 'coverage',
    publishDate: '2026-03-08',
    duration: '12:33',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 10)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ১০)',
  }),
  buildVideo({
    id: 'bgwMdvcdccQ',
    category: 'coverage',
    publishDate: '2026-03-08',
    duration: '10:53',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 11)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ১১)',
  }),
  buildVideo({
    id: '3zaWXBAHP8I',
    category: 'coverage',
    publishDate: '2026-03-09',
    duration: '9:25',
    titleEn: 'Saraswati Puja 2026 — Full Event Coverage (Part 12)',
    titleBn: 'সরস্বতী পূজা ২০২৬ — পূর্ণাঙ্গ অনুষ্ঠান (পর্ব ১২)',
  }),

  // Category 2: Musical & Cultural Performances
  buildVideo({
    id: 'r6p12XY4jdY',
    category: 'performances',
    publishDate: '2026-01-24',
    duration: '3:45',
    titleEn: 'I Will Remain Beside You Like a Shadow — Cultural Song',
    titleBn: 'ছায়া হয়ে তবু পাশে রহিবো — সংগীত পরিবেশনা',
  }),
  buildVideo({
    id: 'vafznDGxKNE',
    category: 'performances',
    publishDate: '2026-01-25',
    duration: '5:05',
    titleEn: 'Saraswati Puja Devotional Song',
    titleBn: 'সরস্বতী পূজা ভক্তিমূলক সংগীত',
  }),
  buildVideo({
    id: 'JC5JLoSFIg4',
    category: 'performances',
    publishDate: '2026-01-25',
    duration: '0:58',
    titleEn: 'Saraswati Puja Song — Officers Club Highlight',
    titleBn: 'সরস্বতী পূজা সংগীত — বিশেষ অংশ',
  }),
  buildVideo({
    id: 'kgYxmX4yeyw',
    category: 'performances',
    publishDate: '2026-03-04',
    duration: '4:59',
    titleEn: 'Ensemble Music Performance (Part 1)',
    titleBn: 'সমবেত সংগীত পরিবেশনা (পর্ব ১)',
  }),
  buildVideo({
    id: 'SNAwBKlH9AY',
    category: 'performances',
    publishDate: '2026-03-05',
    duration: '6:46',
    titleEn: 'Solo Vocal Performance — Chanda Chakraborty',
    titleBn: 'একক সংগীত পরিবেশনা — শিল্পী ছন্দা চক্রবর্তী',
  }),
  buildVideo({
    id: 'ewaBbWQp-L4',
    category: 'performances',
    publishDate: '2026-03-11',
    duration: '8:20',
    titleEn: 'Ma Saraswati Bandana — Invocation Song',
    titleBn: 'মা সরস্বতী বন্দনা — ভক্তিমূলক সংগীত',
  }),
  buildVideo({
    id: 'jifzz4cO3YI',
    category: 'performances',
    publishDate: '2026-03-11',
    duration: '4:24',
    titleEn: 'Stay a Little Longer Beside Me — Classical Song',
    titleBn: 'কিছুক্ষণ আরও না হয় রহিতে কাছে — সংগীত',
  }),
  buildVideo({
    id: 'yackinKgDxI',
    category: 'performances',
    publishDate: '2026-03-11',
    duration: '4:09',
    titleEn: 'Today My Heart Longs to Drift Away — Song',
    titleBn: 'আজ মন চেয়েছে আমি হারিয়ে যাবো — সংগীত',
  }),
  buildVideo({
    id: 't8soa7isUZc',
    category: 'performances',
    publishDate: '2026-03-12',
    duration: '8:49',
    titleEn: 'I Sit in Endless Wonder, O Merciful One — Devotional Song',
    titleBn: 'আমি অপার হয়ে বসে আছি, ওহে দয়াময় — সংগীত',
  }),
  buildVideo({
    id: 'zUREMFF80ug',
    category: 'performances',
    publishDate: '2026-03-16',
    duration: '3:46',
    titleEn: 'Chumki Walks Alone Along the Path — Song',
    titleBn: 'চুমকি চলেছে একা পথে — সংগীত',
  }),
  buildVideo({
    id: '50FoQWkLssw',
    category: 'performances',
    publishDate: '2026-03-16',
    duration: '8:45',
    titleEn: 'O Mother, You Have Made Me Your Devoted Soul — Song',
    titleBn: 'মাগো মা ওগো মা আমারে বানাইলি তুই দিওয়ানা — সংগীত',
  }),
  buildVideo({
    id: 'pEfTondoG_w',
    category: 'performances',
    publishDate: '2026-03-16',
    duration: '5:51',
    titleEn: 'Love Me Today If Never Again — Song',
    titleBn: 'আজকে না হয় ভালোবাসো, আর কোনোদিন নয় — সংগীত',
  }),
  buildVideo({
    id: 'DqNx3_dLvM4',
    category: 'performances',
    publishDate: '2026-03-17',
    duration: '7:04',
    titleEn: 'Speak or Not, My Friend, I Will Stay Beside You — Song',
    titleBn: 'কথা বলো বা না বলো বন্ধু, ছায়া হয়ে পাশে রহিবো — সংগীত',
  }),
  buildVideo({
    id: 'nnZP8PULQEw',
    category: 'performances',
    publishDate: '2026-03-17',
    duration: '6:22',
    titleEn: 'My Son Is a Great Man, a Great Officer — Song',
    titleBn: 'ছেলে আমার মস্ত মানুষ, মস্ত অফিসার — সংগীত',
  }),
  buildVideo({
    id: 'CPMA_T_DDME',
    category: 'performances',
    publishDate: '2026-03-17',
    duration: '6:09',
    titleEn: 'Love Not Me, Love Only My Song — Nazrul Geeti',
    titleBn: 'আমায় নহে গো, ভালোবাসো শুধু, ভালোবাসো মোর গান — নজরুলসংগীত',
  }),
];
