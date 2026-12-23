export const EML_EASE = [0.22, 1, 0.36, 1] as const;

export interface ContactNumber {
  id: string;
  display: string;
  e164: string;
}

export const RESERVATION_NUMBERS: ContactNumber[] = [
  { id: 'primary', display: '0155 114 6629', e164: '201551146629' },
  { id: 'secondary', display: '0112 672 3380', e164: '201126723380' },
];

const WHATSAPP_RESERVE_TEXT =
  'أهلاً، عايزين نحجز مكان لفريقنا في بطولة EML.';

export function getWhatsAppUrl(e164: string): string {
  return `https://wa.me/${e164}?text=${encodeURIComponent(WHATSAPP_RESERVE_TEXT)}`;
}

export interface CategoryItem {
  id: string;
  title: string;
  tagline: string;
  ageRange: string;
  ageRangeParts: { prefix?: string; num1: string; mid?: string; num2?: string; suffix: string };
  image: string;
  imageAlt: string;
}

export interface RuleItem {
  id: string;
  name: string;
  valueParts: Array<{ text: string; isNum?: boolean }>;
  image: string;
  imageAlt: string;
}

export interface RoadStep {
  num: string;
  title: string;
  descParts: Array<{ text: string; isNum?: boolean }>;
}

export interface PrizeItem {
  id: string;
  place: string;
  reward: string;
  amount: string;
  currencySuffix: string;
  highlight?: boolean;
}

export const NAV_LINKS = [
  { href: '#categories', label: 'الفئات' },
  { href: '#rules', label: 'النظام' },
  { href: '#prizes', label: 'الجوائز' },
  { href: '#register', label: 'التسجيل' },
];

export const FOOTER_LINKS = [
  { href: '#categories', label: 'الفئات' },
  { href: '#prizes', label: 'الجوائز' },
  { href: '#register', label: 'التسجيل' },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'open',
    title: 'الفئة الأولى',
    tagline: 'البطولة المفتوحة.',
    ageRange: 'أي سن.',
    ageRangeParts: { num1: '', suffix: 'أي سن.' },
    image: '/images/cat-open.jpg',
    imageAlt: 'لاعبون شباب يركضون بالكرة في ملعب خماسي مضاء ليلاً',
  },
  {
    id: '30-40',
    title: 'الفئة الثانية',
    tagline: 'للي لسه عنده نفس طويل.',
    ageRange: 'من 30 إلى 40 سنة.',
    ageRangeParts: { prefix: 'من ', num1: '30', mid: ' إلى ', num2: '40', suffix: ' سنة.' },
    image: '/images/cat-30.jpg',
    imageAlt: 'لاعبان في الثلاثينات في التحام قوي على الكرة ليلاً',
  },
  {
    id: '40-55',
    title: 'الفئة الثالثة',
    tagline: 'خبرة وتمركز وتمريرة في وقتها.',
    ageRange: 'من 40 إلى 55 سنة.',
    ageRangeParts: { prefix: 'من ', num1: '40', mid: ' إلى ', num2: '55', suffix: ' سنة.' },
    image: '/images/cat-40.jpg',
    imageAlt: 'لاعبو خبرة يمررون الكرة بهدوء في ملعب خماسي ليلاً',
  },
  {
    id: '55-plus',
    title: 'الفئة الرابعة',
    tagline: 'الكورة مالهاش سن.',
    ageRange: '55 سنة فأكثر.',
    ageRangeParts: { num1: '55', suffix: ' سنة فأكثر.' },
    image: '/images/cat-55.jpg',
    imageAlt: 'لاعبون مخضرمون يحتفلون معاً على أرضية ملعب خماسي',
  },
];

export const RULES: RuleItem[] = [
  {
    id: 'format',
    name: 'نظام اللعب',
    valueParts: [{ text: 'مجموعات' }],
    image: '/images/rule-pitch.jpg',
    imageAlt: 'كرة المباراة على خط الملعب الخماسي',
  },
  {
    id: 'group-size',
    name: 'عدد الفرق في المجموعة',
    valueParts: [{ text: '6', isNum: true }, { text: ' فرق' }],
    image: '/images/cat-open.jpg',
    imageAlt: 'تنافس الفرق داخل دور المجموعات',
  },
  {
    id: 'group-matches',
    name: 'ماتشات دور المجموعات',
    valueParts: [{ text: '5', isNum: true }, { text: ' لكل فريق' }],
    image: '/images/cat-30.jpg',
    imageAlt: 'مواجهة بدنية في مباريات المجموعات',
  },
  {
    id: 'pitch',
    name: 'الملعب',
    valueParts: [{ text: 'خماسي' }],
    image: '/images/rule-pitch.jpg',
    imageAlt: 'أرضية الملعب الخماسي تحت الأضواء الكاشفة',
  },
  {
    id: 'squad-size',
    name: 'عدد لاعبي الفريق',
    valueParts: [
      { text: 'من ' },
      { text: '6', isNum: true },
      { text: ' إلى ' },
      { text: '12', isNum: true },
      { text: ' لاعب' },
    ],
    image: '/images/cat-40.jpg',
    imageAlt: 'تشكيلة لاعبي الفريق في الملعب',
  },
  {
    id: 'match-list',
    name: 'قائمة المباراة',
    valueParts: [{ text: '10', isNum: true }, { text: ' لاعبين' }],
    image: '/images/rule-kit.jpg',
    imageAlt: 'تجهيز قائمة اللاعبين وزي المباراة',
  },
  {
    id: 'duration',
    name: 'مدة المباراة',
    valueParts: [
      { text: 'شوطين، كل شوط ' },
      { text: '15', isNum: true },
      { text: ' دقيقة' },
    ],
    image: '/images/hero.jpg',
    imageAlt: 'بداية المباراة في ملعب خماسي ليلاً',
  },
  {
    id: 'halftime',
    name: 'الراحة بين الشوطين',
    valueParts: [{ text: '5', isNum: true }, { text: ' دقايق' }],
    image: '/images/rule-pitch.jpg',
    imageAlt: 'الكرة في انتظار انطلاق الشوط الثاني',
  },
  {
    id: 'kit',
    name: 'زي البطولة لكل فريق',
    valueParts: [{ text: 'تيشيرت وشورت وشراب' }],
    image: '/images/rule-kit.jpg',
    imageAlt: 'طقم البطولة الرسمي تيشيرت وشورت وشراب',
  },
  {
    id: 'tournament-length',
    name: 'مدة البطولة',
    valueParts: [{ text: 'شهر' }],
    image: '/images/cat-55.jpg',
    imageAlt: 'منافسات البطولة على مدار شهر كامل',
  },
  {
    id: 'start-date',
    name: 'موعد البداية',
    valueParts: [{ text: 'يناير ' }, { text: '2027', isNum: true }],
    image: '/images/hero.jpg',
    imageAlt: 'انطلاقة النسخة الأولى في يناير',
  },
];

export const ROAD_STEPS: RoadStep[] = [
  {
    num: '01',
    title: 'سجل فريقك.',
    descParts: [
      { text: 'من ' },
      { text: '6', isNum: true },
      { text: ' إلى ' },
      { text: '12', isNum: true },
      { text: ' لاعب، واختار الفئة العمرية المناسبة.' },
    ],
  },
  {
    num: '02',
    title: 'العب دور المجموعات.',
    descParts: [
      { text: '5', isNum: true },
      { text: ' ماتشات في مجموعة من ' },
      { text: '6', isNum: true },
      { text: ' فرق.' },
    ],
  },
  {
    num: '03',
    title: 'اتأهل.',
    descParts: [{ text: 'المركز الأول أو التاني في المجموعة يكمل المشوار.' }],
  },
  {
    num: '04',
    title: 'ارفع الدرع.',
    descParts: [{ text: 'البطل ياخد درع الدوري والميداليات الدهبية والجايزة المالية.' }],
  },
];

export const PRIZES: PrizeItem[] = [
  {
    id: 'first',
    place: 'المركز الأول',
    reward: 'ميداليات ذهبية ودرع الدوري.',
    amount: '50,000',
    currencySuffix: 'ج كحد أدنى',
    highlight: true,
  },
  {
    id: 'second',
    place: 'المركز الثاني',
    reward: 'ميداليات فضية.',
    amount: '15,000',
    currencySuffix: 'ج كحد أدنى',
  },
  {
    id: 'third',
    place: 'المركز الثالث',
    reward: 'ميداليات برونزية.',
    amount: '10,000',
    currencySuffix: 'ج كحد أدنى',
  },
];
