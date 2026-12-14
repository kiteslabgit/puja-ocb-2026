export const PUBLICATIONS_META = {
  eyebrow: {
    en: 'Publications · Bani Archana 1432',
    bn: 'স্মরণিকা ও প্রকাশনা · বাণী অর্চনা ১৪৩২',
  },
  title: {
    en: 'Annual Puja Publications & Souvenirs',
    bn: 'বার্ষিক পূজা স্মরণিকা ও প্রকাশনা আর্কাইভ',
  },
  subtitle: {
    en: 'Browse, read online in our interactive souvenir reader, or download printable PDF editions of Mangalalok and Sharadiya Puja souvenirs published by Officers Club Dhaka.',
    bn: 'অফিসার্স ক্লাব ঢাকা থেকে প্রকাশিত ঐতিহ্যবাহী ‘মঙ্গলালোক’ এবং শারদীয় পূজা স্মরণিকার বার্ষিক সংস্করণসমূহ ব্রাউজ করুন, অনলাইনে পড়ুন অথবা পিডিএফ সংস্করণ ডাউনলোড করুন।',
  },
  categories: [
    { id: 'all', label: { en: 'All Editions', bn: 'সকল সংস্করণ' } },
    { id: 'bani-archana', label: { en: 'Bani Archana (Mangalalok)', bn: 'বাণী অর্চনা (মঙ্গলালোক)' } },
    { id: 'sharadiya', label: { en: 'Sharadiya Souvenirs', bn: 'শারদীয় স্মরণিকা' } },
  ],
  searchPlaceholder: {
    en: 'Search by title, year (e.g. 1432, 2026), or theme...',
    bn: 'শিরোনাম, বঙ্গাব্দ বা সাল দিয়ে খুঁজুন (যেমন: ১৪৩২, মঙ্গলালোক)...',
  },
};

export const PUBLICATIONS = [
  {
    id: 'mangalalok-1432',
    category: 'bani-archana',
    featured: true,
    yearLabel: { en: '1432 BS · 2026', bn: '১৪৩২ বঙ্গাব্দ · ২০২৬' },
    coverSeal: { en: '1432', bn: '১৪৩২' },
    issueTag: { en: 'Latest · Bani Archana 1432', bn: 'সর্বশেষ · বাণী অর্চনা ১৪৩২' },
    title: { en: 'Mangalalok 1432', bn: 'মঙ্গলালোক ১৪৩২' },
    subtitle: {
      en: 'Saraswati Puja & Bani Archana Annual Souvenir 2026',
      bn: 'শ্রীশ্রী সরস্বতী পূজা ও বাণী অর্চনা স্মরণিকা ২০২৬',
    },
    editor: {
      en: 'Puja Udjapon Sub-Committee, Officers Club Dhaka',
      bn: 'পূজা উদযাপন উপকমিটি, অফিসার্স ক্লাব ঢাকা',
    },
    pagesLabel: { en: '68 Pages · PDF', bn: '৬৮ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/mangalalok-1432-2026.pdf',
    coverPalette: {
      bg: 'from-[#0B1F44] via-[#132C5E] to-[#1E3B75]',
    },
    synopsis: {
      en: 'Commemorating Shukla Panchami 09 Magh 1432 (23 January 2026) with messages from Hon’ble Advisers and Ambassadors, philosophical essays on wisdom, Pushpanjali mantras, and the full cultural program.',
      bn: '০৯ মাঘ ১৪৩২ (২৩ জানুয়ারি ২০২৬) উপলক্ষে প্রকাশিত বিশেষ স্মরণিকা—মাননীয় উপদেষ্টা ও কূটনীতিকদের বাণী, জ্ঞান-সাহিত্য বিষয়ক প্রবন্ধ, মন্ত্রাবলি ও সম্পূর্ণ অনুষ্ঠানসূচি সমৃদ্ধ।',
    },
    readerPages: [
      {
        heading: { en: 'Editorial Note · Light of Learning', bn: 'সম্পাদকীয় · জ্ঞানের আলোকবর্তিকা' },
        author: { en: 'Editorial Board, Mangalalok 1432', bn: 'সম্পাদনা পরিষদ, মঙ্গলালোক ১৪৩২' },
        body: {
          en: [
            'On the crisp winter morning of Shukla Panchami (09 Magh 1432 / 23 January 2026), we proudly present Mangalalok 1432 — the annual commemorative souvenir of Bani Archana at Officers Club Dhaka.',
            'Devi Saraswati symbolizes fearless inquiry, artistic grace, and ethical clarity. In an era of rapid change, Her white lotus reminds us that knowledge attains true nobility only when anchored in compassion and civic harmony.',
            'We extend deepest gratitude to Dr. Sheikh Abdur Rashid (Chairman, OCD), Mr. A B M Abdus Sattar (General Secretary), all distinguished guests, writers, and club families whose warmth makes Bani Archana shine year after year.',
          ],
          bn: [
            'শীতের কুয়াশাচ্ছন্ন শুক্লাপঞ্চমীর পুণ্য প্রভাতে (০৯ মাঘ ১৪৩২ / ২৩ জানুয়ারি ২০২৬) অফিসার্স ক্লাব ঢাকা আয়োজিত বাণী অর্চনা উপলক্ষে প্রকাশিত হলো ঐতিহ্যবাহী স্মরণিকা ‘মঙ্গলালোক ১৪৩২’।',
            'দেবী সরস্বতী কেবল অক্ষরজ্ঞানের অধিষ্ঠাত্রী নন; তিনি যুক্তি, বিনয়, সংগীত, শিল্পকলা ও মানবিক বিবেকের শাশ্বত প্রতীক। পরিবর্তিত বিশ্বব্যবস্থায় সত্যিকারের প্রজ্ঞা তখনই সার্থক হয় যখন তা সমাজে সম্প্রীতি ও কল্যাণ বয়ে আনে।',
            'এই প্রকাশনা সফল করতে যাঁরা বাণী, প্রবন্ধ, কবিতা ও শুভেচ্ছা দিয়ে আমাদের সমৃদ্ধ করেছেন, সেই সকল গুণীজন ও ক্লাব পরিবারের প্রতি জানাই আন্তরিক কৃতজ্ঞতা।',
          ],
        },
      },
      {
        heading: { en: 'The Symbolism of White Lotus & Veena', bn: 'শ্বেতপদ্ম ও বীণার আধ্যাত্মিক দর্শন' },
        author: { en: 'Bani Archana Literary Essay', bn: 'বাণী অর্চনা বিশেষ প্রবন্ধ' },
        body: {
          en: [
            'Unlike martial iconography, Goddess Saraswati carries no weapon. Her four hands hold the Veena, the sacred manuscript (Pustaka), the crystal rosary (Akshamala), and the gesture of serene reassurance.',
            'The Veena teaches equilibrium: strings pulled too tightly snap, while strings left too loose produce no melody. So too must human intellect balance rigor with empathy, and tradition with fresh imagination.',
          ],
          bn: [
            'দেবী সরস্বতীর হাতে কোনো অস্ত্র নেই—তাঁর হস্তে শোভিত বীণা, পুস্তক ও অক্ষমালা। এটি প্রমাণ করে যে অজ্ঞানতার অন্ধকার দূর করার শ্রেষ্ঠ শক্তি হলো জ্ঞান, সুর ও সংযম।',
            'বীণার তার খুব শক্ত করে বাঁধলে ছিঁড়ে যায়, আবার ঢিলা রাখলে সুর বাজে না। ঠিক তেমনি মানবজীবনেও যুক্তি ও হৃদয়াবেগের সুষম সমন্বয়েই জন্ম নেয় পরিপূর্ণ প্রজ্ঞা ও সৃজনশীলতা।',
          ],
        },
      },
      {
        heading: { en: 'Hatey Khori: First Letters of Wonder', bn: 'হাতেখড়ি: অক্ষরপরিচয়ের পুণ্য মুহূর্ত' },
        author: { en: 'Cultural Heritage Desk', bn: 'সাংস্কৃতিক ঐতিহ্য বিভাগ' },
        body: {
          en: [
            'Every year at 9:30 AM on the Officers Club Dhaka lawn, young children sit gently before the mandap holding white chalk over black slates to trace their very first sacred letters.',
            'This intimate ceremony binds generations together, reminding parents and elders alike that education begins with reverence, joy, and community blessing.',
          ],
          bn: [
            'প্রতি বছর সকাল ৯:৩০ মিনিটে অফিসার্স ক্লাব ঢাকা প্রাঙ্গণে কোমলমতি শিশুদের হাতে খড়িমাটি তুলে দিয়ে স্লেটে প্রথম বর্ণমালা (অ, আ, ক, খ) লেখানোর মধ্য দিয়ে উদযাপিত হয় ‘হাতেখড়ি’।',
            'প্রজন্ম থেকে প্রজন্মে এই স্নেহময় আনুষ্ঠানিকতা শিশুদের মনে বিদ্যার প্রতি শ্রদ্ধা ও জানার অদম্য কৌতূহল জাগিয়ে তোলে।',
          ],
        },
      },
      {
        heading: { en: 'Sacred Chants & Program Digest (1432)', bn: 'মন্ত্রাবলি ও অনুষ্ঠানসূচি সারসংক্ষেপ (১৪৩২)' },
        author: { en: 'Puja Udjapon Sub-Committee', bn: 'পূজা উদযাপন উপকমিটি' },
        body: {
          en: [
            'Pushpanjali Mantra: Oṁ namaḥ bhadrakālyai namo nityaṁ sarasvatyai namo namaḥ, veda-vedāṅga-vedānta-vidyāsthānebhya eva ca. Eṣa sacandana-puṣpa-bilvapatrāñjaliḥ oṁ sarasvatyai namaḥ.',
            'Key Timings on Friday, 23 January 2026: Puja Begins 7:30 AM · Pushpanjali & Hatey Khori 9:30 AM · Lamp Lighting 9:50 AM · Discussion 10:00 AM · Prasad 11:30 AM · Cultural Evening 6:30 PM · Appayon 7:30–10:00 PM.',
          ],
          bn: [
            'পুষ্পাঞ্জলি মন্ত্র: ওঁ নমঃ ভদ্রকাল্যৈ নমো নিত্যং সরস্বত্যৈ নমো নমঃ, বেদবেদাঙ্গবেদান্তবিদ্যাস্থানেভ্য এব চ। এষ সচন্দনপুষ্পবিল্বপত্রাঞ্জলিঃ ওঁ সরস্বত্যৈ নমঃ।।',
            '২৩ জানুয়ারি ২০২৬ শুক্রবারের প্রধান সময়সূচি: পূজারম্ভ সকাল ৭:৩০ · পুষ্পাঞ্জলি ও হাতেখড়ি সকাল ৯:৩০ · প্রদীপ প্রজ্বলন সকাল ৯:৫০ · আলোচনা সকাল ১০:০০ · প্রসাদ বেলা ১১:৩০ · সাংস্কৃতিক অনুষ্ঠান সন্ধ্যা ৬:৩০ · আপ্যায়ন সন্ধ্যা ৭:৩০–১০:০০ মি.।',
          ],
        },
      },
    ],
  },
  {
    id: 'sharadiya-1432',
    category: 'sharadiya',
    featured: false,
    yearLabel: { en: '1432 BS · 2025', bn: '১৪৩২ বঙ্গাব্দ · ২০২৫' },
    coverSeal: { en: 'Autumn', bn: 'শারদীয়' },
    issueTag: { en: 'Sharadiya · Autumn 1432', bn: 'শারদীয় · আশ্বিন ১৪৩২' },
    title: { en: 'Sharadiya Smaranika 1432', bn: 'শারদীয় স্মরণিকা ১৪৩২' },
    subtitle: {
      en: 'Annual Sharadiya Literary Anthology & Cultural Chronicle',
      bn: 'বার্ষিক শারদীয় সাহিত্য সংকলন ও সাংস্কৃতিক স্মারক',
    },
    editor: {
      en: 'Officers Club Dhaka Literary Wing',
      bn: 'অফিসার্স ক্লাব ঢাকা সাহিত্য ও প্রকাশনা পরিষদ',
    },
    pagesLabel: { en: '84 Pages · PDF', bn: '৮৪ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/sharadiya-smaranika-1432-2025.pdf',
    coverPalette: {
      bg: 'from-[#162C5B] via-[#263C74] to-[#6E2651]',
    },
    synopsis: {
      en: 'Autumn essays, Bengali poetry, Baily Road cultural memoirs, and photo retrospectives authored by club members and acclaimed guest writers.',
      bn: 'শরতের কাশফুল, বাংলার ঐতিহ্য, বেইলি রোডের স্মৃতিকথা, কবিতা ও ছোটগল্পে সমৃদ্ধ অফিসার্স ক্লাব ঢাকার বার্ষিক শারদীয় সাহিত্য সংকলন।',
    },
    readerPages: [
      {
        heading: { en: 'Autumn Clouds Over Baily Road', bn: 'বেইলি রোডের আকাশে শরতের মেঘ' },
        author: { en: 'Sharadiya Editorial Collective', bn: 'শারদীয় সম্পাদনা পরিষদ' },
        body: {
          en: [
            'Every Ashwin, white kashphool and clear blue skies herald Sharadiya festivities across Bangladesh. This anthology gathers stories of fellowship, civic service, and enduring friendship nurtured within Officers Club Dhaka.',
            'From classic essays on Bengal’s heritage arts to heartfelt verse by younger family members, Sharadiya Smaranika 1432 celebrates creativity across generations.',
          ],
          bn: [
            'প্রতি আশ্বিনে শুভ্র কাশফুল ও নীল আকাশ বাংলার বুকে নিয়ে আসে শারদীয় উৎসবের আনন্দবার্তা। অফিসার্স ক্লাব ঢাকার সদস্য ও সুধীজনদের লেখায় সমৃদ্ধ এই সংকলন সম্প্রীতি ও সৌহার্দ্যের দলিল।',
            'প্রবীণদের স্মৃতিচারণ আর নবীনদের কবিতা ও চিত্রকলায় শারদীয় স্মরণিকা ১৪৩২ প্রজন্মের সেতুবন্ধন রচনা করেছে।',
          ],
        },
      },
      {
        heading: { en: 'Inclusive Heritage & Community Stewardship', bn: 'অসাম্প্রদায়িক ঐতিহ্য ও সামাজিক সম্প্রীতি' },
        author: { en: 'Featured Cultural Essay', bn: 'বিশেষ সাংস্কৃতিক প্রবন্ধ' },
        body: {
          en: [
            'Festivals in Dhaka have long been shared spaces where neighbors, colleagues, and friends of all faiths gather over music, literature, and warm hospitality.',
            'Through charitable outreach and open cultural evenings, the Puja community continues to honor the timeless humanist spirit of Bengal.',
          ],
          bn: [
            'ঢাকার উৎসবসমূহ যুগ যুগ ধরে সকল ধর্ম ও বর্ণের মানুষের মিলনক্ষেত্র। সংগীত, সাহিত্য ও আন্তরিক আপ্যায়নের মধ্য দিয়ে এখানে মানবতার জয়গান ধ্বনিত হয়।',
            'সামাজিক কল্যাণমূলক কর্মকাণ্ড ও উন্মুক্ত সাংস্কৃতিক সন্ধ্যার মাধ্যমে আমাদের ঐতিহ্য আরও সমৃদ্ধ হয়ে চলেছে।',
          ],
        },
      },
    ],
  },
  {
    id: 'mangalalok-1431',
    category: 'bani-archana',
    featured: false,
    yearLabel: { en: '1431 BS · 2025', bn: '১৪৩১ বঙ্গাব্দ · ২০২৫' },
    coverSeal: { en: '1431', bn: '১৪৩১' },
    issueTag: { en: 'Archive · Bani Archana 1431', bn: 'আর্কাইভ · বাণী অর্চনা ১৪৩১' },
    title: { en: 'Mangalalok 1431', bn: 'মঙ্গলালোক ১৪৩১' },
    subtitle: {
      en: 'Bani Archana Commemorative Edition — February 2025',
      bn: 'বাণী অর্চনা স্মারক প্রকাশনা — ফেব্রুয়ারি ২০২৫',
    },
    editor: {
      en: 'Puja Udjapon Sub-Committee (1431)',
      bn: 'পূজা উদযাপন উপকমিটি (১৪৩১)',
    },
    pagesLabel: { en: '64 Pages · PDF', bn: '৬৪ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/mangalalok-1431-2025.pdf',
    coverPalette: {
      bg: 'from-[#0D234A] via-[#1B3A70] to-[#3A285B]',
    },
    synopsis: {
      en: 'Unveiled during the memorable February 2025 Bani Archana ceremony at Officers Club Dhaka, pairing devotional literature with community solidarity.',
      bn: 'ফেব্রুয়ারি ২০২৫-এ অফিসার্স ক্লাব ঢাকায় উন্মোচিত ‘মঙ্গলালোক ১৪৩১’—আধ্যাত্মিক প্রবন্ধ, মানবিক সহমর্মিতা ও শিশুদের চিত্রাঙ্কন সংকলন।',
    },
    readerPages: [
      {
        heading: { en: 'Compassion as the Fruit of Knowledge', bn: 'সহমর্মিতাই জ্ঞানের শ্রেষ্ঠ ফসল' },
        author: { en: 'Mangalalok 1431 Opening Essay', bn: 'মঙ্গলালোক ১৪৩১ প্রারম্ভিক নিবন্ধ' },
        body: {
          en: [
            'Unveiled amidst ceremonial lamp lighting in February 2025, Mangalalok 1431 dedicated its pages to resilience, empathy, and the healing power of community solidarity.',
            'Alongside classical essays on Saraswati worship in Bengal, the issue preserved touching reflections honoring civic courage and collective care.',
          ],
          bn: [
            'ফেব্রুয়ারি ২০২৫-এ মঙ্গল প্রদীপ প্রজ্বলনের মধ্য দিয়ে উন্মোচিত ‘মঙ্গলালোক ১৪৩১’ উৎসর্গ করা হয়েছিল মানবিক সংহতি, সহমর্মিতা ও প্রজ্ঞার কল্যাণময় শক্তিকে।',
            'বাংলায় সরস্বতী পূজার ইতিহাসমূলক প্রবন্ধের পাশাপাশি এই সংখ্যায় স্থান পেয়েছে সমাজকল্যাণ ও সম্প্রীতির অনন্য বার্তা।',
          ],
        },
      },
      {
        heading: { en: 'Saraswati Worship in Historical Bengal', bn: 'বাংলার ইতিহাসে সরস্বতী আরাধনা' },
        author: { en: 'Heritage Archive', bn: 'ঐতিহ্য অন্বেষণ' },
        body: {
          en: [
            'From ancient Pala-era stone sculptures in Bengal museums to neighborhood schools and Dhaka University’s Jagannath Hall, Saraswati Puja reflects Bengal’s deep reverence for letters and art.',
            'Officers Club Dhaka proudly carries forward this luminous civic tradition in the heart of Ramna.',
          ],
          bn: [
            'প্রাচীন পাল যুগের ভাস্কর্য থেকে শুরু করে বাংলার পাঠশালা ও ঢাকা বিশ্ববিদ্যালয়ের ঐতিহ্যবাহী উৎসব—সরস্বতী পূজা বাঙালির জ্ঞান ও শিল্পপ্রীতির অনন্য নিদর্শন।',
            'রমনার প্রাণকেন্দ্রে অফিসার্স ক্লাব ঢাকা সেই ঐতিহ্যকে পরম যত্নে লালন করে চলেছে।',
          ],
        },
      },
    ],
  },
  {
    id: 'mangalalok-1430',
    category: 'bani-archana',
    featured: false,
    yearLabel: { en: '1430 BS · 2024', bn: '১৪৩০ বঙ্গাব্দ · ২০২৪' },
    coverSeal: { en: '1430', bn: '১৪৩০' },
    issueTag: { en: 'Archive · Basant & Falgun', bn: 'আর্কাইভ · বসন্ত ও ফাল্গুন' },
    title: { en: 'Mangalalok 1430', bn: 'মঙ্গলালোক ১৪৩০' },
    subtitle: {
      en: 'Spring Confluence Issue — Basant Panchami 2024',
      bn: 'বসন্তপঞ্চমী ও পহেলা ফাল্গুন বিশেষ সংখ্যা ২০২৪',
    },
    editor: {
      en: 'Puja Udjapon Sub-Committee (1430)',
      bn: 'পূজা উদযাপন উপকমিটি (১৪৩০)',
    },
    pagesLabel: { en: '60 Pages · PDF', bn: '৬০ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/mangalalok-1430-2024.pdf',
    coverPalette: {
      bg: 'from-[#102652] via-[#21427F] to-[#4A2557]',
    },
    synopsis: {
      en: 'Published when Basant Panchami aligned with Pohela Falgun on 14 February 2024 — featuring essays on Raga Basant, spring poetry, and ethical leadership.',
      bn: '১৪ ফেব্রুয়ারি ২০২৪-এ বসন্তপঞ্চমী ও পহেলা ফাল্গুনের মিলনতিথিতে প্রকাশিত—রাগ বসন্ত, ঋতুরাজের কবিতা ও নৈতিক নেতৃত্ব বিষয়ক সংকলন।',
    },
    readerPages: [
      {
        heading: { en: 'When Basant Panchami Meets Pohela Falgun', bn: 'বসন্তপঞ্চমী ও পহেলা ফাল্গুনের মিলন' },
        author: { en: 'Mangalalok 1430 Editorial', bn: 'মঙ্গলালোক ১৪৩০ সম্পাদকীয়' },
        body: {
          en: [
            'Rarely does the calendar weave such poetic harmony: on 14 February 2024, Shukla Panchami arrived hand-in-hand with Pohela Falgun, painting Officers Club Dhaka in lotus pink, ivory white, and golden marigold.',
            'This edition captures that unforgettable spring symphony in verse, musical commentary, and archival photography.',
          ],
          bn: [
            '১৪ ফেব্রুয়ারি ২০২৪-এ একই দিনে শ্রীপঞ্চমী ও পহেলা ফাল্গুনের আগমন অফিসার্স ক্লাব ঢাকা প্রাঙ্গণকে এক অনন্য নান্দনিক আভায় রাঙিয়ে তুলেছিল।',
            'কবিতা, সংগীত আলোচনা এবং আলোকচিত্রের মাধ্যমে সেই অবিস্মরণীয় বসন্তদিনকে ধারণ করেছে ‘মঙ্গলালোক ১৪৩০’।',
          ],
        },
      },
    ],
  },
  {
    id: 'sharadiya-alok-1430',
    category: 'sharadiya',
    featured: false,
    yearLabel: { en: '1430 BS · 2023', bn: '১৪৩০ বঙ্গাব্দ · ২০২৩' },
    coverSeal: { en: 'Alok', bn: 'আলোক' },
    issueTag: { en: 'Sharadiya · Archive 1430', bn: 'শারদীয় · আর্কাইভ ১৪৩০' },
    title: { en: 'Sharadiya Alok 1430', bn: 'শারদীয় আলোক ১৪৩০' },
    subtitle: {
      en: 'Collector Issue — Essays, Travelogues & Youth Writing',
      bn: 'সংগ্রাহক সংখ্যা — প্রবন্ধ, ভ্রমণকাহিনি ও কিশোর লেখা',
    },
    editor: {
      en: 'Officers Club Dhaka Publication Desk',
      bn: 'অফিসার্স ক্লাব ঢাকা প্রকাশনা বিভাগ',
    },
    pagesLabel: { en: '76 Pages · PDF', bn: '৭৬ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/sharadiya-alok-1430-2023.pdf',
    coverPalette: {
      bg: 'from-[#091A3A] via-[#1C386E] to-[#7A2A5B]',
    },
    synopsis: {
      en: 'A treasured Sharadiya edition spotlighting Old Dhaka sculpture craftsmanship, travelogues, devotional hymns, and creative writing by club youth.',
      bn: 'পুরান ঢাকার মৃৎশিল্পীদের নিপুণ কারুকার্য, ভ্রমণসাহিত্য, ভক্তিমূলক গীত ও ক্লাবের নবীন সদস্যদের লেখায় সমৃদ্ধ শারদীয় সংখ্যা।',
    },
    readerPages: [
      {
        heading: { en: 'Artisans of Clay & Devotion in Dhaka', bn: 'ঢাকার মৃৎশিল্প ও ঐতিহ্যের কারিগর' },
        author: { en: 'Heritage Feature', bn: 'ঐতিহ্য নিবন্ধ' },
        body: {
          en: [
            'Behind every luminous Saraswati and Sharadiya pratima stand generations of master potters who shape river clay with bamboo frames, straw, and quiet devotion.',
            'Sharadiya Alok 1430 pays tribute to these unsung custodians of Bengal’s living visual arts.',
          ],
          bn: [
            'প্রতিটি স্নিগ্ধ প্রতিমার নেপথ্যে থাকেন বাংলার ঐতিহ্যবাহী মৃৎশিল্পীরা, যাঁরা নদীর পলিমাটি, খড় আর পরম ভক্তিতে প্রাণ সঞ্চার করেন।',
            '‘শারদীয় আলোক ১৪৩০’ বাংলার এই নিভৃতচারী শিল্পীদের প্রতি শ্রদ্ধাঞ্জলি নিবেদন করেছে।',
          ],
        },
      },
    ],
  },
  {
    id: 'mangalalok-1429',
    category: 'bani-archana',
    featured: false,
    yearLabel: { en: '1429 BS · 2023', bn: '১৪২৯ বঙ্গাব্দ · ২০২৩' },
    coverSeal: { en: '1429', bn: '১৪২৯' },
    issueTag: { en: 'Heritage Archive · 1429', bn: 'ঐতিহ্য আর্কাইভ · ১৪২৯' },
    title: { en: 'Mangalalok 1429', bn: 'মঙ্গলালোক ১৪২৯' },
    subtitle: {
      en: 'Bani Archana Heritage & Retrospective Souvenir 2023',
      bn: 'বাণী অর্চনা ঐতিহ্য ও স্মৃতিচারণ স্মরণিকা ২০২৩',
    },
    editor: {
      en: 'Puja Udjapon Sub-Committee (1429)',
      bn: 'পূজা উদযাপন উপকমিটি (১৪২৯)',
    },
    pagesLabel: { en: '56 Pages · PDF', bn: '৫৬ পৃষ্ঠা · পিডিএফ' },
    pdfUrl: '/publications/mangalalok-heritage-1429-2023.pdf',
    coverPalette: {
      bg: 'from-[#0B1F44] via-[#173264] to-[#27467E]',
    },
    synopsis: {
      en: 'Chronicling decades of Officers Club Dhaka Puja memories, honoring past organizers, and celebrating the joyful return of full community gatherings.',
      bn: 'অফিসার্স ক্লাব ঢাকার পূজার দীর্ঘ ঐতিহ্য, পূর্বসূরি আয়োজকদের স্মরণ এবং আনন্দঘন পুনর্মিলনীর স্মারক সংস্করণ।',
    },
    readerPages: [
      {
        heading: { en: 'Decades of Fellowship at 26 Baily Road', bn: '২৬ বেইলি রোডে সম্প্রীতির দীর্ঘ পরম্পরা' },
        author: { en: 'Archival Chronicle', bn: 'আর্কাইভ প্রতিবেদন' },
        body: {
          en: [
            'Across decades, Officers Club Dhaka has served as more than a recreational landmark — it has been a vibrant cultural sanctuary where generations celebrate national and spiritual heritage together.',
            'Mangalalok 1429 gathers cherished recollections from senior patrons who shaped the enduring warmth of Bani Archana.',
          ],
          bn: [
            'দশকের পর দশক ধরে অফিসার্স ক্লাব ঢাকা কেবল একটি ক্লাব প্রাঙ্গণ নয়, বরং প্রজন্মের পর প্রজন্মের সাংস্কৃতিক ও আধ্যাত্মিক সম্প্রীতির এক প্রাণবন্ত মিলনকেন্দ্র।',
            '‘মঙ্গলালোক ১৪২৯’-এ সংকলিত হয়েছে প্রবীণ পৃষ্ঠপোষক ও সংগঠকদের মূল্যবান স্মৃতিচারণ।',
          ],
        },
      },
    ],
  },
];
