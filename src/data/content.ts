export type FaqCategory =
  | 'all'
  | 'hifz-loops'
  | 'carplay-auto'
  | 'offline-tafsir'
  | 'privacy-backups';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
  steps?: string[];
}

export interface HifzModePreview {
  id: 'verse-loop' | 'echo-pause' | 'chain-link' | 'drive-cockpit';
  label: string;
  summary: string;
  arabicAyah: string;
  ayahRef: string;
  specLabel: string;
  specValue: string;
}

export interface ReciterItem {
  id: string;
  name: string;
  arabicName: string;
  style: string;
  bitrate: string;
  note: string;
  recommended?: boolean;
}

export const SUPPORT_EMAIL = 'solimanonchip@gmail.com';
export const APP_WEB_URL = 'https://quran-drive.ai.studio/';

export const APP_METRICS = [
  { value: '114', label: 'Complete Surahs' },
  { value: '6,236', label: 'Verses Indexed' },
  { value: '11', label: 'Whole-Quran Reciters' },
  { value: '8', label: 'Authentic Tafsir Editions' },
];

export const HIFZ_MODE_PREVIEWS: HifzModePreview[] = [
  {
    id: 'verse-loop',
    label: 'Verse Loop (1x–10x)',
    summary:
      'Repeat any single Ayah or custom Surah range up to 10 times before advancing so your ear locks in exact tajweed cadence during daily drives.',
    arabicAyah: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ',
    ayahRef: 'Surah Al-Qamar · 54:17',
    specLabel: 'Loop Multiplier',
    specValue: '1x – 10x per Ayah',
  },
  {
    id: 'echo-pause',
    label: 'Echo Pause',
    summary:
      'Inserts a timed silent gap directly after every verse so you can recite aloud from memory before the next repetition begins.',
    arabicAyah: 'رَتِّلِ الْقُرْآنَ تَرْتِيلًا',
    ayahRef: 'Surah Al-Muzzammil · 73:4',
    specLabel: 'Silent Recitation Window',
    specValue: 'Auto-timed to Ayah length',
  },
  {
    id: 'chain-link',
    label: 'Chain Link Mode',
    summary:
      'Gradually links memorized verses together (Ayah 1, Ayah 1–2, Ayah 1–3) so transitions between consecutive verses feel effortless.',
    arabicAyah: 'إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ',
    ayahRef: 'Surah Al-Isra · 17:9',
    specLabel: 'Cumulative Linking',
    specValue: 'Range-aware progression',
  },
  {
    id: 'drive-cockpit',
    label: 'CarPlay & Steering Wheel',
    summary:
      'Large high-contrast Drive Mode UI paired with native Apple CarPlay, Android Auto, and steering-wheel Next/Prev actions to mark ayahs memorized.',
    arabicAyah: 'فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ',
    ayahRef: 'Surah Al-Muzzammil · 73:20',
    specLabel: 'Vehicle Integration',
    specValue: 'CarPlay · Android Auto · AVRCP',
  },
];

export const FEATURED_RECITERS: ReciterItem[] = [
  {
    id: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    arabicName: 'مشاري راشد العفاسي',
    style: 'Murattal',
    bitrate: '128 kbps',
    note: 'Clear articulation and balanced tempo ideal for daily commute memorization.',
    recommended: true,
  },
  {
    id: 'husary-muallim',
    name: 'Mahmoud Khalil Al-Husary (Muallim)',
    arabicName: 'محمود خليل الحصري (المعلم)',
    style: 'Muallim',
    bitrate: '128 kbps',
    note: 'Dedicated Hifz teacher recitation with measured pauses and strict tajweed clarity.',
    recommended: true,
  },
  {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    arabicName: 'محمود خليل الحصري',
    style: 'Murattal',
    bitrate: '128 kbps',
    note: 'Gold-standard tajweed precision and steady rhythm for verifying pronunciation.',
    recommended: true,
  },
  {
    id: 'minshawi',
    name: 'Mohamed Siddiq Al-Minshawi',
    arabicName: 'محمد صديق المنشاوي',
    style: 'Murattal',
    bitrate: '128 kbps',
    note: 'Deeply expressive classical Egyptian murattal that anchors verse melody in memory.',
  },
  {
    id: 'abdul-basit',
    name: 'Abdul Basit Abdul Samad',
    arabicName: 'عبد الباسط عبد الصمد',
    style: 'Murattal',
    bitrate: '192 kbps',
    note: 'High-bitrate murattal with unmistakable resonance and deliberate verse cadence.',
  },
  {
    id: 'sudais',
    name: 'Abdurrahmaan As-Sudais',
    arabicName: 'عبد الرحمن السديس',
    style: 'Haramain',
    bitrate: '192 kbps',
    note: 'Masjid al-Haram recitation style suited for brisk murajaah revision on highway drives.',
  },
];

export const COMMUTE_STEPS = [
  {
    index: '01.',
    kicker: 'Tilawah & Hifz Engine',
    title: 'Verse-by-Verse Loops, Chain Link & Echo Pauses',
    description:
      'Repeat individual ayahs 1x to 10x, weave consecutive verses together in Chain Link mode, or enable Echo Pause to recite from memory before the next verse plays.',
  },
  {
    index: '02.',
    kicker: 'Hands-Free Safety',
    title: 'Apple CarPlay, Android Auto & Steering Controls',
    description:
      'Browse Quick Hifz Surahs, switch among 11 whole-Quran reciters, and map Bluetooth steering-wheel buttons via MediaSession to replay ayahs or mark them memorized without touching your phone.',
  },
  {
    index: '03.',
    kicker: 'Tadabbur & Offline Mode',
    title: 'Word Glosses, 8 Tafsir Editions & Offline Surahs',
    description:
      'Download entire Surahs ahead of tunnel or highway commutes, inspect word-by-word lexical meanings, and listen to spoken Tafsir narration while keeping your eyes on the road.',
  },
  {
    index: '04.',
    kicker: 'Zero-Account Privacy',
    title: 'Consistency Goals & Device-Only Storage',
    description:
      'Set weekly Hifz targets, review listening history and monthly streak calendars, and export or restore your local JSON progress backup—with zero accounts, zero ads, and zero tracking.',
  },
];

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'hifz-loops', label: 'Hifz & Audio Loops' },
  { id: 'carplay-auto', label: 'CarPlay & Android Auto' },
  { id: 'offline-tafsir', label: 'Offline & Tafsir' },
  { id: 'privacy-backups', label: 'Privacy & Data Reset' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'echo-pause-how',
    category: 'hifz-loops',
    categoryLabel: 'Hifz & Audio Loops',
    question: 'How do Verse Loops, Chain Link, and Echo Pause work together?',
    answer:
      'QuranDrive lets you combine verse repetition (1x to 10x per ayah) with Echo Pause—a timed silent window proportional to each ayah—so you can recite aloud before the reciter repeats or advances. Chain Link mode connects consecutive verses cumulatively across your selected range.',
  },
  {
    id: 'carplay-android-auto',
    category: 'carplay-auto',
    categoryLabel: 'CarPlay & Android Auto',
    question: 'How do I control QuranDrive from my steering wheel or car head unit?',
    answer:
      'QuranDrive integrates native Apple CarPlay, Android Auto, and standard Bluetooth AVRCP MediaSession controls so you never need to hold your phone while driving.',
    steps: [
      'Connect your iPhone or Android device via CarPlay, Android Auto, or vehicle Bluetooth.',
      'Open the Car Controls screen inside QuranDrive to customize what Next, Previous, and Pause/Play steering buttons do (e.g., replay current ayah or mark ayah memorized).',
      'Use Quick Hifz presets on your vehicle display to launch your active Surah range immediately.',
    ],
  },
  {
    id: 'background-audio-pauses',
    category: 'carplay-auto',
    categoryLabel: 'CarPlay & Android Auto',
    question: 'Why does recitation audio stop when my phone screen turns off?',
    answer:
      'OS battery savers can suspend background MediaSession playback if unrestricted audio permissions are disabled.',
    steps: [
      'On Android: Go to Settings → Apps → QuranDrive → Battery and set it to Unrestricted.',
      'On iOS: Disable Low Power Mode during long drives and ensure Background App Refresh is enabled.',
      'If running as a web app in Safari/Chrome, tap "Enter Drive Mode" to keep playback metadata active on the lock screen.',
    ],
  },
  {
    id: 'offline-surah-download',
    category: 'offline-tafsir',
    categoryLabel: 'Offline & Tafsir',
    question: 'How do I download whole Surahs for offline commutes without cellular data?',
    answer:
      'Each reciter supports per-Surah offline caching so your Hifz loops continue uninterrupted in tunnels, rural highways, or flights.',
    steps: [
      'Select your preferred Surah and Reciter inside the Player view.',
      'Tap the Download Offline button to store all ayah audio segments locally on your device.',
      'An "Offline Mode · Downloaded surah audio active" indicator confirms local playback whenever connectivity drops.',
    ],
  },
  {
    id: 'spoken-tafsir',
    category: 'offline-tafsir',
    categoryLabel: 'Offline & Tafsir',
    question: 'Can I listen to Tafsir while driving without reading small text?',
    answer:
      'Yes. QuranDrive includes 8 authentic Tafsir editions in English and Arabic and supports spoken Tafsir narration using native device speech synthesis—ideal for safe Tadabbur reflection during your commute.',
  },
  {
    id: 'zero-account-privacy',
    category: 'privacy-backups',
    categoryLabel: 'Privacy & Data Reset',
    question: 'Does QuranDrive require an account, or upload my Hifz progress to the cloud?',
    answer:
      'No. QuranDrive stores your memorized ayahs, listening history, weekly Hifz goals, and offline audio strictly on your device using local storage. There are no user accounts, no cloud tracking, and no advertisements. You can export or import a JSON backup file anytime to transfer progress to a new device.',
  },
  {
    id: 'erase-local-data',
    category: 'privacy-backups',
    categoryLabel: 'Privacy & Data Reset',
    question: 'How do I completely erase my QuranDrive progress and cached audio?',
    answer:
      'Because QuranDrive holds zero server-side accounts, clearing your app storage or resetting Surah progress inside the app immediately and permanently removes all saved data. You can also submit a local-data assistance or verification request in the Privacy & Data section below.',
  },
];

export const STORE_REVIEW_URLS = [
  {
    store: 'Apple App Store & Google Play',
    field: 'Marketing / App Website URL',
    hash: '',
    purpose:
      'Official QuranDrive landing portal detailing Hifz loops, 11 reciters, CarPlay, Android Auto, and offline audio.',
  },
  {
    store: 'Apple App Store (Guideline 1.5) & Google Play',
    field: 'Support URL',
    hash: '#support',
    purpose:
      'Searchable troubleshooting FAQs for CarPlay/Hifz/Offline audio, direct developer email, 24–48h SLA, and support form.',
  },
  {
    store: 'Apple App Store (Guideline 5.1.1) & Google Play',
    field: 'Privacy Policy URL',
    hash: '#privacy',
    purpose:
      'Full disclosure of device-only local storage, zero-account / zero-tracking architecture, audio & CarPlay permissions.',
  },
  {
    store: 'Apple (5.1.1v) & Google Play Data Safety',
    field: 'Data Deletion & Reset URL',
    hash: '#account-deletion',
    purpose:
      'Explains zero server accounts, step-by-step on-device data/cache removal, and provides a web deletion/support verification form.',
  },
  {
    store: 'Apple App Store & Google Play',
    field: 'Terms of Use (EULA) URL',
    hash: '#terms',
    purpose:
      'Usage terms, Uthmani Quranic text & reciter attribution, Apple EULA notice, and developer contact details.',
  },
];
