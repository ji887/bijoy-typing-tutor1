export interface LessonData {
  id: string;
  moduleNumber: number;
  orderIndex: number;
  title: string;
  titleBn: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  keyFocus: string;
  targetText: string;
}

export interface ModuleInfo {
  number: number;
  title: string;
  titleBn: string;
  description: string;
  iconName: string;
}

export const MODULES: ModuleInfo[] = [
  {
    number: 1,
    title: 'Home Row & Basic Consonants',
    titleBn: 'মডিউল ১: হোম রো ও প্রাথমিক ব্যঞ্জনবর্ণ',
    description: 'হোম রো কীগুলোর অবস্থান আয়ত্ত করুন: ক, খ, ত, থ, দ, ধ, ব, ভ, প, ফ, ম',
    iconName: 'Keyboard',
  },
  {
    number: 2,
    title: 'Vowels & Kar (কার)',
    titleBn: 'মডিউল ২: স্বরবর্ণ ও কার চিহ্নের ব্যবহার',
    description: 'পূর্বে কার (ি, ে, ৈ, ো) এবং সাধারণ কার (া, ু, ূ, ৃ) সঠিকভাবে টাইপ করা শিখুন',
    iconName: 'Sparkles',
  },
  {
    number: 3,
    title: 'Conjuncts / যুক্তবর্ণ Mastery',
    titleBn: 'মডিউল ৩: যুক্তবর্ণের নির্ভুল কৌশল',
    description: 'হসন্ত (g) দিয়ে জটিল যুক্তবর্ণ: ক্ষ, জ্ঞ, ঞ্জ, স্ত্র, ত্ত, ন্দ, ম্প, শ্চ, ষ্ণ',
    iconName: 'Layers',
  },
  {
    number: 4,
    title: 'Bengali Digits & Punctuation',
    titleBn: 'মডিউল ৪: বাংলা সংখ্যা ও বিরামচিহ্ন',
    description: 'বাংলা সংখ্যা (০-৯), দাঁড়ি (।), কমা, প্রশ্নবোধক চিহ্ন ও অন্যান্য চিহ্ন',
    iconName: 'Hash',
  },
  {
    number: 5,
    title: 'Real-world Official Paragraphs',
    titleBn: 'মডিউল ৫: সরকারি অফিস ও সংবাদপত্রের অনুচ্ছেদ',
    description: 'প্রকৃত দাপ্তরিক চিঠি, সম্পাদকীয় এবং সাহিত্যিক অনুচ্ছেদ টাইপিং চর্চা',
    iconName: 'FileText',
  },
];

export const INITIAL_LESSONS: LessonData[] = [
  // MODULE 1: HOME ROW & BASIC CONSONANTS
  {
    id: 'lesson-1-1',
    moduleNumber: 1,
    orderIndex: 1,
    title: 'Home Row: ক and ত (Keys j & k)',
    titleBn: 'হোম রো: ক এবং ত',
    difficulty: 'beginner',
    keyFocus: 'j, k, Space',
    description: 'ডান হাতের তর্জনী দিয়ে j (ক) এবং মধ্যমা দিয়ে k (ত) টাইপ করার অভ্যাস করুন।',
    targetText: 'ক ত ক ত কক তত কতক কত কত ক ত কক তত কতক কত',
  },
  {
    id: 'lesson-1-2',
    moduleNumber: 1,
    orderIndex: 2,
    title: 'Home Row: দ and ব (Keys l & h)',
    titleBn: 'হোম রো: দ এবং ব',
    difficulty: 'beginner',
    keyFocus: 'l, h, j, k',
    description: 'ডান হাতের অনামিকা দিয়ে l (দ) এবং তর্জনী বামে এনে h (ব) টাইপ করুন।',
    targetText: 'ব দ ব দ কদ বদ বক তব কদ বদ বক তব কদব বদত কতব',
  },
  {
    id: 'lesson-1-3',
    moduleNumber: 1,
    orderIndex: 3,
    title: 'Shift Keys: খ, থ, ধ, ভ (Keys J, K, L, H)',
    titleBn: 'শিফট কি: খ, থ, ধ, ভ',
    difficulty: 'beginner',
    keyFocus: 'Shift+j, Shift+k, Shift+l, Shift+h',
    description: 'বাম হাতের কনিষ্ঠা দিয়ে Shift চেপে ধরে খ, থ, ধ এবং ভ টাইপ করুন।',
    targetText: 'খ থ ধ ভ খত কথ বধ ভব বখ খধ ভদ কথক ধবধব ভবদহ',
  },
  {
    id: 'lesson-1-4',
    moduleNumber: 1,
    orderIndex: 4,
    title: 'Home Row Mastery: শব্দ গঠন',
    titleBn: 'হোম রো শব্দ অনুশীলন',
    difficulty: 'beginner',
    keyFocus: 'j, J, k, K, l, L, h, H',
    description: 'হোম রো অক্ষরের সমন্বয়ে অর্থপূর্ণ বাংলা শব্দ টাইপ করুন।',
    targetText: 'বকবক কতকত খত ভদ কথক কথকত ধবধব ভকত কদমতল বকবক',
  },

  // MODULE 2: VOWELS & KAR
  {
    id: 'lesson-2-1',
    moduleNumber: 2,
    orderIndex: 1,
    title: 'Aa-kar & U-kar (Keys f & s)',
    titleBn: 'আ-কার ও উ-কার (া, ু)',
    difficulty: 'beginner',
    keyFocus: 'f (া), s (ু)',
    description: 'বাম হাতের তর্জনী দিয়ে f (া) এবং অনামিকা দিয়ে s (ু) ব্যঞ্জনবর্ণের পর টাইপ করুন।',
    targetText: 'কা তা দা বা বাতা কাকা তাতা দাদা বাবা বকু কুতু বুবু কাদা',
  },
  {
    id: 'lesson-2-2',
    moduleNumber: 2,
    orderIndex: 2,
    title: 'Pre-base Kar: Hroshwo I-kar ি (Key d)',
    titleBn: 'পূর্বে ই-কার ি (কি d)',
    difficulty: 'intermediate',
    keyFocus: 'd (ি), j, k, l, h',
    description: 'বিজয় ক্লাসিকে ই-কার (d) ব্যঞ্জনবর্ণের পূর্বে টাইপ করতে হয়! যেমন: কি (d + j)',
    targetText: 'কি তি দি বি কিতি দিদি বিবি দিক বিদ তিতি কিতাব দিন বাকি',
  },
  {
    id: 'lesson-2-3',
    moduleNumber: 2,
    orderIndex: 3,
    title: 'Pre-base Kar: E-kar & O-kar (Keys c & x)',
    titleBn: 'পূর্বে এ-কার ও ও-কার (ে, ো)',
    difficulty: 'intermediate',
    keyFocus: 'c (ে), x (ো)',
    description: 'এ-কার (c) ও ও-কার (x) অক্ষরের আগে টাইপ হয়। যেমন: কে (c+j), কো (x+j)',
    targetText: 'কে তে দে বে কো তো দো বো কেক দেবা তোতা বোকাদল বোতল কেতাব',
  },
  {
    id: 'lesson-2-4',
    moduleNumber: 2,
    orderIndex: 4,
    title: 'Full Vowels with Hasanta: অ, আ, ই, উ, এ, ও',
    titleBn: 'হসন্ত দিয়ে পূর্ণ স্বরবর্ণ গঠন',
    difficulty: 'intermediate',
    keyFocus: 'F, g+f, g+d, g+s, g+c, g+x',
    description: 'বিজয় ক্লাসিকে হসন্ত (g) চেপে স্বরবর্ণের কার চাপলে মূল স্বরবর্ণ পাওয়া যায়।',
    targetText: 'অমর আকাশ ইতি উহা এক ওল অমর আকাশ ইতি উহা এক ওল অমল আদব',
  },

  // MODULE 3: CONJUNCTS / যুক্তবর্ণ MASTERY
  {
    id: 'lesson-3-1',
    moduleNumber: 3,
    orderIndex: 1,
    title: 'The Golden Conjunct: ক্ষ (j + g + Shift+N)',
    titleBn: 'বিশেষ যুক্তবর্ণ: ক্ষ (ক + ্ + ষ)',
    difficulty: 'intermediate',
    keyFocus: 'j + g + N',
    description: 'ক্ষ তৈরির নিয়ম: ক (j) + হসন্ত (g) + মূর্ধন্য-ষ (Shift+N)',
    targetText: 'ক্ষ ক্ষমা ক্ষতি ক্ষেত্র রক্ষা শিক্ষা পরীক্ষা দক্ষ কক্ষ শিক্ষার্থী',
  },
  {
    id: 'lesson-3-2',
    moduleNumber: 3,
    orderIndex: 2,
    title: 'Knowledge Conjunct: জ্ঞ (u + g + Shift+I)',
    titleBn: 'যুক্তবর্ণ: জ্ঞ (জ + ্ + ঞ)',
    difficulty: 'intermediate',
    keyFocus: 'u + g + I',
    description: 'জ্ঞ তৈরির নিয়ম: জ (u) + হসন্ত (g) + ঞ (Shift+I)',
    targetText: 'জ্ঞান জ্ঞানী অজ্ঞ বিজ্ঞান প্রজ্ঞা অজ্ঞাত বিশেষজ্ঞ বিজ্ঞাপিত',
  },
  {
    id: 'lesson-3-3',
    moduleNumber: 3,
    orderIndex: 3,
    title: 'N-series Conjuncts: ন্দ, ন্ধ, ন্ত, ষ্ণ',
    titleBn: 'ন-বর্গীয় যুক্তবর্ণ: ন্দ, ন্ধ, ন্ত, ষ্ণ',
    difficulty: 'advanced',
    keyFocus: 'b+g+l, b+g+L, b+g+k, N+g+B',
    description: 'আনন্দ, বন্ধু, শান্ত এবং উষ্ণ শব্দগুলোতে যুক্তবর্ণের সঠিক ব্যবহার শিখুন।',
    targetText: 'আনন্দ বন্ধু শান্ত উষ্ণ অনন্ত সুন্দর অন্ধ গন্ধ কৃষ্ণ তৃষ্ণা বৃন্ত',
  },
  {
    id: 'lesson-3-4',
    moduleNumber: 3,
    orderIndex: 4,
    title: 'Triple Conjunct: স্ত্র and Complex Shapes (ত্ত, ম্প, শ্চ)',
    titleBn: 'জটিল যুক্তবর্ণ: স্ত্র, ত্ত, ম্প, শ্চ',
    difficulty: 'advanced',
    keyFocus: 'n+g+k+z, k+g+k, m+g+r, M+g+y',
    description: 'স্ত্রী (n+g+k+z+D), উত্তর (k+g+k), সম্পদ (m+g+r), নিশ্চয় (M+g+y)',
    targetText: 'স্ত্রী বস্ত্র অস্ত্র উত্তর সম্পত্তি নিশ্চয় পশ্চিম কষ্ট চেষ্টা সৃষ্টি',
  },

  // MODULE 4: PUNCTUATION & NUMBERS
  {
    id: 'lesson-4-1',
    moduleNumber: 4,
    orderIndex: 1,
    title: 'Bengali Digits: ১, ২, ৩, ৪, ৫, ৬, ৭, ৮, ৯, ০',
    titleBn: 'বাংলা সংখ্যা গণনা (১-০)',
    difficulty: 'beginner',
    keyFocus: '1, 2, 3, 4, 5, 6, 7, 8, 9, 0',
    description: 'কীবোর্ডের উপরের সারির সংখ্যা কী চেপে বাংলা সংখ্যা টাইপ করুন।',
    targetText: '১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ০ ১২ ৩৪ ৫৬ ৭৮ ৯০ ১৯৮১ ২০২৪ ১৯৭১',
  },
  {
    id: 'lesson-4-2',
    moduleNumber: 4,
    orderIndex: 2,
    title: 'Bengali Punctuation: দাঁড়ি (Shift+G), কমা, চন্দ্রবিন্দু',
    titleBn: 'বাংলা বিরামচিহ্ন ও দাঁড়ি (।)',
    difficulty: 'intermediate',
    keyFocus: 'Shift+G (।), & (ঁ), | (ঃ), \\ (ৎ)',
    description: 'বাংলা দাঁড়ি দিতে Shift + G চাপুন। চন্দ্রবিন্দু দিতে Shift + 7 (&)।',
    targetText: 'চাঁদ হাসে। মা ডাকেন, ভাত খাও। দুঃখ ও সুখ! হঠাৎ বিদ্যুৎ চমকাল।',
  },

  // MODULE 5: REAL-WORLD PARAGRAPHS
  {
    id: 'lesson-5-1',
    moduleNumber: 5,
    orderIndex: 1,
    title: 'National Identity: আমাদের মাতৃভাষা বাংলা',
    titleBn: 'অনুচ্ছেদ: আমাদের প্রিয় মাতৃভাষা',
    difficulty: 'intermediate',
    keyFocus: 'Combined Real Paragraph',
    description: '১৯৫২ সালের রক্তঝরা ভাষা আন্দোলনের ইতিহাস নিয়ে বাস্তবধর্মী অনুচ্ছেদ।',
    targetText: 'বাংলা আমাদের প্রাণের ভাষা। ১৯৫২ সালের ২১শে ফেব্রুয়ারি আমাদের বীর সন্তানেরা মাতৃভাষার মর্যাদার জন্য জীবন উৎসর্গ করেছিলেন। তাঁদের এই আত্মত্যাগের মধ্য দিয়ে বাংলা বিশ্বমঞ্চে অনন্য স্বীকৃতি লাভ করেছে।',
  },
  {
    id: 'lesson-5-2',
    moduleNumber: 5,
    orderIndex: 2,
    title: 'Official Letter: সরকারি দাপ্তরিক আবেদনপত্র',
    titleBn: 'দাপ্তরিক অনুচ্ছেদ: সরকারি অফিস আদেশ',
    difficulty: 'advanced',
    keyFocus: 'Formal Government Bengali',
    description: 'সরকারি চাকরির টাইপিং পরীক্ষায় যে ধরনের ফরম্যাট আসে তা অনুশীলন করুন।',
    targetText: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। সকল মন্ত্রণালয় ও বিভাগের কর্মকর্তাদের অবগতির জন্য জানানো যাচ্ছে যে, আগামী রবিবার সকাল দশ ঘটিকায় গুরুত্বপূর্ণ সমন্বয় সভা অনুষ্ঠিত হইবে। যথাসময়ে উপস্থিত থাকতে নির্দেশ প্রদান করা হলো।',
  },
  {
    id: 'lesson-5-3',
    moduleNumber: 5,
    orderIndex: 3,
    title: 'Literary Prose: রবীন্দ্রনাথের সোনার তরী',
    titleBn: 'সাহিত্যিক গদ্য: সোনার তরী ও নদীমাতৃক বাংলা',
    difficulty: 'advanced',
    keyFocus: 'Rich Literary Bengali',
    description: 'বাংলা সাহিত্যের সৌন্দর্যমণ্ডিত ভাষা ও যুক্তবর্ণের মিশ্রণ।',
    targetText: 'গগনে গরজে মেঘ, ঘন বরষা। কূলে একা বসে আছি, নাহি ভরসা। রাশি রাশি ভারা ভারা ধান কাটা হলো সারা, ভরা নদী ক্ষুরধারা খরপরশা। কাটিতে কাটিতে ধান এলো বরষা। একখানি ছোট ক্ষেত, আমি একেলা।',
  },
];

// Timed Speed Test Standard Presets
export const SPEED_TEST_DURATIONS = [
  { label: '১ মিনিট (Quick Test)', seconds: 60, id: 'timed_1m' },
  { label: '৩ মিনিট (Standard)', seconds: 180, id: 'timed_3m' },
  { label: '৫ মিনিট (Government Standard)', seconds: 300, id: 'timed_5m' },
  { label: '১০ মিনিট (Official Exam Mode)', seconds: 600, id: 'timed_10m' },
];

export const PRACTICE_PARAGRAPHS = [
  {
    title: 'ডিজিটাল বাংলাদেশ থেকে স্মার্ট বাংলাদেশ',
    category: 'editorial',
    text: 'তথ্যপ্রযুক্তির অভাবনীয় প্রসারের মাধ্যমে বাংলাদেশ আজ উন্নয়ন ও অগ্রগতির নতুন দিগন্তে পদার্পণ করেছে। নাগরিক সেবা এখন সাধারণ মানুষের হাতের মুঠোয় পৌঁছে গেছে। প্রযুক্তি নির্ভর জ্ঞানভিত্তিক সমাজ বিনির্মাণে কম্পিউটার ও বাংলা টাইপিংয়ে দক্ষতা অর্জন প্রতিটি নাগরিকের জন্য একটি অত্যন্ত গুরুত্বপূর্ণ যোগ্যতা।',
  },
  {
    title: 'বাংলাদেশের রূপসী প্রকৃতি ও ঋতুবৈচিত্র্য',
    category: 'literature',
    text: 'ষড়ঋতুর দেশ বাংলাদেশ। গ্রীষ্মের তীব্র রোদ আর কালবৈশাখীর তাণ্ডবের পর স্নিগ্ধ শান্তির পরশ নিয়ে আগমন ঘটে বর্ষার। কদম, জুঁই আর বকুলের সুবাসে বিমোহিত হয় মন। এরপর শুভ্র কাশফুলের মেলা বসিয়ে আসে রূপসী শরৎ। হিমেল হাওয়ায় শীতের চাদর মুড়ি দিয়ে আসে বসন্তের রাজকীয় সমারোহ।',
  },
  {
    title: 'দাপ্তরিক চিঠি: প্রশিক্ষণ কর্মশালা সংক্রান্ত',
    category: 'government',
    text: 'বাংলাদেশ সচিবালয়, ঢাকা। এতদ্বারা সংশ্লিষ্ট সকল শাখার কর্মচারীদের সদয় অবগতির জন্য জানানো যাচ্ছে যে, বিজয় কীবোর্ড ও কম্পিউটারে বাংলা টাইপিংয়ের গতি বৃদ্ধির লক্ষ্যে আগামী সোমবার থেকে তিন দিনব্যাপী এক বিশেষ প্রশিক্ষণ কর্মশালা আয়োজন করা হয়েছে। সকল কর্মকর্তা ও কর্মচারীকে উক্ত কর্মশালায় অংশ নিতে অনুরোধ করা যাচ্ছে।',
  },
];
