import type { Lang } from '../hooks/useLanguage';
import type { VideoSlide } from '../hooks/useVideoSlider';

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

export function getWhatsAppUrl(e164: string, lang: Lang = 'ar'): string {
  const text =
    lang === 'ar'
      ? 'أهلاً، عايزين نحجز مكان لفريقنا في بطولة EML.'
      : 'Hello, we would like to reserve a spot for our team in the EML tournament.';
  return `https://wa.me/${e164}?text=${encodeURIComponent(text)}`;
}

export interface CategoryItem {
  id: string;
  title: string;
  tagline: string;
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

export interface TournamentCopy {
  nav: {
    ariaLabel: string;
    logoAlt: string;
    links: Array<{ href: string; label: string }>;
    cta: string;
    switchLabel: string;
    switchAria: string;
  };
  hero: {
    headline: string;
    metaParts: Array<{ text: string; isNum?: boolean }>;
  };
  categories: {
    label: string;
    items: CategoryItem[];
  };
  nextEdition: {
    label: string;
    statementParts: Array<{ text: string; isNum?: boolean }>;
    startPrefix: string;
    startMonth: string;
    startYear: string;
    adsCountPrefix: string;
    adsCountNum: string;
    adsCountSuffix: string;
    slides: VideoSlide[];
  };
  rules: {
    label: string;
    items: RuleItem[];
  };
  road: {
    label: string;
    steps: RoadStep[];
  };
  prizes: {
    label: string;
    items: PrizeItem[];
  };
  bestGoals: {
    label: string;
    heading: string;
    slides: VideoSlide[];
  };
  oneLine: {
    num: string;
    rest: string;
  };
  register: {
    label: string;
    discountPrefix: string;
    discountNum: string;
    discountSuffix: string;
    currency: string;
    primaryCta: string;
    secondaryCta: string;
    numbersLabel: string;
    meta: string;
  };
  footer: {
    arena: string;
    navAria: string;
    links: Array<{ href: string; label: string }>;
  };
  media: {
    prevVideo: string;
    nextVideo: string;
    secondsUnit: string;
    playVideo: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    fullscreen: string;
    exitFullscreen: string;
    seekBar: string;
  };
}

export const TOURNAMENT_COPY: Record<Lang, TournamentCopy> = {
  ar: {
    nav: {
      ariaLabel: 'التنقل الرئيسي',
      logoAlt: 'EML دوري كبار مصر',
      links: [
        { href: '#categories', label: 'الفئات' },
        { href: '#rules', label: 'النظام' },
        { href: '#prizes', label: 'الجوائز' },
        { href: '#register', label: 'التسجيل' },
      ],
      cta: 'سجل فريقك',
      switchLabel: 'EN',
      switchAria: 'التبديل إلى اللغة الإنجليزية',
    },
    hero: {
      headline: 'ملعب خماسي، وفريقك، وشهر كامل منافسة.',
      metaParts: [
        { text: 'بطولة خماسي. ' },
        { text: '4', isNum: true },
        { text: ' فئات. يناير ' },
        { text: '2027', isNum: true },
        { text: '.' },
      ],
    },
    categories: {
      label: 'الفئات',
      items: [
        {
          id: 'open',
          title: 'الفئة الأولى',
          tagline: 'البطولة المفتوحة.',
          ageRangeParts: { num1: '', suffix: 'أي سن.' },
          image: '/images/cat-open.jpg',
          imageAlt: 'لاعبون شباب يركضون بالكرة في ملعب خماسي مضاء ليلاً',
        },
        {
          id: '30-40',
          title: 'الفئة الثانية',
          tagline: 'للي لسه عنده نفس طويل.',
          ageRangeParts: { prefix: 'من ', num1: '30', mid: ' إلى ', num2: '40', suffix: ' سنة.' },
          image: '/images/cat-30.jpg',
          imageAlt: 'لاعبان في الثلاثينات في التحام قوي على الكرة ليلاً',
        },
        {
          id: '40-55',
          title: 'الفئة الثالثة',
          tagline: 'خبرة وتمركز وتمريرة في وقتها.',
          ageRangeParts: { prefix: 'من ', num1: '40', mid: ' إلى ', num2: '55', suffix: ' سنة.' },
          image: '/images/cat-40.jpg',
          imageAlt: 'لاعبو خبرة يمررون الكرة بهدوء في ملعب خماسي ليلاً',
        },
        {
          id: '55-plus',
          title: 'الفئة الرابعة',
          tagline: 'الكورة مالهاش سن.',
          ageRangeParts: { num1: '55', suffix: ' سنة فأكثر.' },
          image: '/images/cat-55.jpg',
          imageAlt: 'لاعبون مخضرمون يحتفلون معاً على أرضية ملعب خماسي',
        },
      ],
    },
    nextEdition: {
      label: 'النسخة الجاية',
      statementParts: [
        { text: 'البطولة بتبدأ في يناير وبتستمر على مدار شهر. مجموعات من ' },
        { text: '6', isNum: true },
        { text: ' فرق، وكل فريق ليه ' },
        { text: '5', isNum: true },
        { text: ' ماتشات في مجموعته، والهدف إنك تخلص الأول أو التاني علشان تتأهل.' },
      ],
      startPrefix: 'البداية:',
      startMonth: 'يناير',
      startYear: '2027',
      adsCountPrefix: 'إعلانات البطولة ·',
      adsCountNum: '3',
      adsCountSuffix: 'فيديوهات',
      slides: [
        {
          id: 'ad-1',
          index: '01',
          title: 'إعلان النسخة الجاية',
          subtitle: 'الإعلان الرسمي للبطولة',
          durationSeconds: 29,
          src: '/video/EML%20NEW%20ADV4.mp4',
          previewTime: 5.0,
        },
        {
          id: 'ad-2',
          index: '02',
          title: 'البطولة بتبدأ قريب',
          subtitle: 'سجل فريقك واستعد للمنافسة',
          durationSeconds: 45,
          src: '/video/EML%20NEW%20AD%201.mp4',
          previewTime: 3.0,
        },
        {
          id: 'ad-3',
          index: '03',
          title: 'تحدي المجموعات والدرع',
          subtitle: 'شهر كامل من كورة الخماسي',
          durationSeconds: 31,
          src: '/video/EML%20NEW%20AD%202%20.mp4',
          previewTime: 3.0,
        },
      ],
    },
    rules: {
      label: 'نظام البطولة',
      items: [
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
      ],
    },
    road: {
      label: 'طريقك للدرع',
      steps: [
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
      ],
    },
    prizes: {
      label: 'الجوائز',
      items: [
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
      ],
    },
    bestGoals: {
      label: 'أجمل الأهداف',
      heading: 'أجمل أهداف البطولة.',
      slides: [
        {
          id: 'goals-1',
          index: '01',
          title: 'أجمل أهداف البطولة',
          subtitle: 'لقطات من الملاعب',
          durationSeconds: 31,
          src: '/video/EML%20GOALS.mp4',
          previewTime: 0.5,
        },
        {
          id: 'goals-2',
          index: '02',
          title: 'حماس المنافسة والأهداف',
          subtitle: 'من قلب الماتشات',
          durationSeconds: 31,
          src: '/video/EML%20ADV2.mp4',
          previewTime: 2.0,
        },
      ],
    },
    oneLine: {
      num: '30',
      rest: ' دقيقة لعب تفرق بين فريق بيشارك وفريق بيرفع الدرع.',
    },
    register: {
      label: 'التسجيل',
      discountPrefix: 'خصم ',
      discountNum: '30%',
      discountSuffix: ' على اشتراك الفريق حالياً.',
      currency: 'ج',
      primaryCta: 'احجز على واتساب',
      secondaryCta: 'واتساب الرقم التاني',
      numbersLabel: 'أرقام الحجز:',
      meta: 'الرسوم للفريق كامل. زي البطولة بيتسلم لكل فريق.',
    },
    footer: {
      arena: 'Champions Arena',
      navAria: 'روابط التذييل',
      links: [
        { href: '#categories', label: 'الفئات' },
        { href: '#prizes', label: 'الجوائز' },
        { href: '#register', label: 'التسجيل' },
      ],
    },
    media: {
      prevVideo: 'الفيديو السابق',
      nextVideo: 'الفيديو التالي',
      secondsUnit: 'ثانية',
      playVideo: 'تشغيل الفيديو',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      mute: 'كتم الصوت',
      unmute: 'تشغيل الصوت',
      fullscreen: 'ملء الشاشة',
      exitFullscreen: 'إنهاء ملء الشاشة',
      seekBar: 'شريط التقدم',
    },
  },
  en: {
    nav: {
      ariaLabel: 'Primary navigation',
      logoAlt: 'EML Egypt Masters League',
      links: [
        { href: '#categories', label: 'Divisions' },
        { href: '#rules', label: 'Format' },
        { href: '#prizes', label: 'Prizes' },
        { href: '#register', label: 'Register' },
      ],
      cta: 'Register team',
      switchLabel: 'عربي',
      switchAria: 'Switch to Arabic',
    },
    hero: {
      headline: 'One pitch, your squad, and a full month of competition.',
      metaParts: [
        { text: 'Five a side tournament. ' },
        { text: '4', isNum: true },
        { text: ' divisions. January ' },
        { text: '2027', isNum: true },
        { text: '.' },
      ],
    },
    categories: {
      label: 'Divisions',
      items: [
        {
          id: 'open',
          title: 'Division One',
          tagline: 'The open championship.',
          ageRangeParts: { num1: '', suffix: 'Any age.' },
          image: '/images/cat-open.jpg',
          imageAlt: 'Young players sprinting on a floodlit five a side pitch at night',
        },
        {
          id: '30-40',
          title: 'Division Two',
          tagline: 'For players who still have the legs.',
          ageRangeParts: { prefix: 'Ages ', num1: '30', mid: ' to ', num2: '40', suffix: '.' },
          image: '/images/cat-30.jpg',
          imageAlt: 'Adult players in a tight shoulder duel for the ball at night',
        },
        {
          id: '40-55',
          title: 'Division Three',
          tagline: 'Experience, positioning, and the right pass.',
          ageRangeParts: { prefix: 'Ages ', num1: '40', mid: ' to ', num2: '55', suffix: '.' },
          image: '/images/cat-40.jpg',
          imageAlt: 'Experienced players passing across a floodlit pitch at night',
        },
        {
          id: '55-plus',
          title: 'Division Four',
          tagline: 'Football has no age limit.',
          ageRangeParts: { prefix: 'Ages ', num1: '55', suffix: ' and over.' },
          image: '/images/cat-55.jpg',
          imageAlt: 'Senior veteran players together on a floodlit five a side pitch',
        },
      ],
    },
    nextEdition: {
      label: 'Next Edition',
      statementParts: [
        { text: 'The tournament kicks off in January and runs for a full month. Groups of ' },
        { text: '6', isNum: true },
        { text: ' teams, each team plays ' },
        { text: '5', isNum: true },
        { text: ' group matches, and finishing first or second sends you through.' },
      ],
      startPrefix: 'Kickoff:',
      startMonth: 'January',
      startYear: '2027',
      adsCountPrefix: 'Tournament ads ·',
      adsCountNum: '3',
      adsCountSuffix: 'videos',
      slides: [
        {
          id: 'ad-1',
          index: '01',
          title: 'Next Edition Promo',
          subtitle: 'Official tournament announcement',
          durationSeconds: 29,
          src: '/video/EML%20NEW%20ADV4.mp4',
          previewTime: 5.0,
        },
        {
          id: 'ad-2',
          index: '02',
          title: 'Kickoff Approaches',
          subtitle: 'Register your squad and get ready',
          durationSeconds: 45,
          src: '/video/EML%20NEW%20AD%201.mp4',
          previewTime: 3.0,
        },
        {
          id: 'ad-3',
          index: '03',
          title: 'Groups & Shield Challenge',
          subtitle: 'A full month of five a side',
          durationSeconds: 31,
          src: '/video/EML%20NEW%20AD%202%20.mp4',
          previewTime: 3.0,
        },
      ],
    },
    rules: {
      label: 'Tournament Rules',
      items: [
        {
          id: 'format',
          name: 'Competition format',
          valueParts: [{ text: 'Group stage' }],
          image: '/images/rule-pitch.jpg',
          imageAlt: 'Match football on the white chalk line of a five a side pitch',
        },
        {
          id: 'group-size',
          name: 'Teams per group',
          valueParts: [{ text: '6', isNum: true }, { text: ' teams' }],
          image: '/images/cat-open.jpg',
          imageAlt: 'Teams competing in the group stage',
        },
        {
          id: 'group-matches',
          name: 'Group stage matches',
          valueParts: [{ text: '5', isNum: true }, { text: ' per team' }],
          image: '/images/cat-30.jpg',
          imageAlt: 'Match action in group fixtures',
        },
        {
          id: 'pitch',
          name: 'Pitch',
          valueParts: [{ text: 'Five a side' }],
          image: '/images/rule-pitch.jpg',
          imageAlt: 'Floodlit five a side pitch surface',
        },
        {
          id: 'squad-size',
          name: 'Squad size',
          valueParts: [
            { text: '6', isNum: true },
            { text: ' to ' },
            { text: '12', isNum: true },
            { text: ' players' },
          ],
          image: '/images/cat-40.jpg',
          imageAlt: 'Team lineup on the pitch',
        },
        {
          id: 'match-list',
          name: 'Matchday list',
          valueParts: [{ text: '10', isNum: true }, { text: ' players' }],
          image: '/images/rule-kit.jpg',
          imageAlt: 'Matchday kit and squad preparation',
        },
        {
          id: 'duration',
          name: 'Match duration',
          valueParts: [
            { text: 'Two halves, ' },
            { text: '15', isNum: true },
            { text: ' minutes each' },
          ],
          image: '/images/hero.jpg',
          imageAlt: 'Kickoff on a floodlit night pitch',
        },
        {
          id: 'halftime',
          name: 'Halftime break',
          valueParts: [{ text: '5', isNum: true }, { text: ' minutes' }],
          image: '/images/rule-pitch.jpg',
          imageAlt: 'Match ball waiting for the second half',
        },
        {
          id: 'kit',
          name: 'Tournament kit per team',
          valueParts: [{ text: 'Shirt, shorts, and socks' }],
          image: '/images/rule-kit.jpg',
          imageAlt: 'Official tournament kit folded on locker bench',
        },
        {
          id: 'tournament-length',
          name: 'Tournament duration',
          valueParts: [{ text: 'One month' }],
          image: '/images/cat-55.jpg',
          imageAlt: 'A full month of tournament matches',
        },
        {
          id: 'start-date',
          name: 'Start date',
          valueParts: [{ text: 'January ' }, { text: '2027', isNum: true }],
          image: '/images/hero.jpg',
          imageAlt: 'First edition kicking off in January',
        },
      ],
    },
    road: {
      label: 'Road to the Shield',
      steps: [
        {
          num: '01',
          title: 'Register your team.',
          descParts: [
            { text: '6', isNum: true },
            { text: ' to ' },
            { text: '12', isNum: true },
            { text: ' players, choose the matching age division.' },
          ],
        },
        {
          num: '02',
          title: 'Play the group stage.',
          descParts: [
            { text: '5', isNum: true },
            { text: ' matches in a ' },
            { text: '6', isNum: true },
            { text: ' team group.' },
          ],
        },
        {
          num: '03',
          title: 'Qualify.',
          descParts: [{ text: 'First or second place in the group advances.' }],
        },
        {
          num: '04',
          title: 'Lift the shield.',
          descParts: [{ text: 'Champions take the league shield, gold medals, and cash prize.' }],
        },
      ],
    },
    prizes: {
      label: 'Prizes',
      items: [
        {
          id: 'first',
          place: 'First Place',
          reward: 'Gold medals and the league shield.',
          amount: '50,000',
          currencySuffix: 'EGP minimum',
          highlight: true,
        },
        {
          id: 'second',
          place: 'Second Place',
          reward: 'Silver medals.',
          amount: '15,000',
          currencySuffix: 'EGP minimum',
        },
        {
          id: 'third',
          place: 'Third Place',
          reward: 'Bronze medals.',
          amount: '10,000',
          currencySuffix: 'EGP minimum',
        },
      ],
    },
    bestGoals: {
      label: 'Best Goals',
      heading: 'Best goals of the tournament.',
      slides: [
        {
          id: 'goals-1',
          index: '01',
          title: 'Best Goals Reel',
          subtitle: 'Highlights from the pitch',
          durationSeconds: 31,
          src: '/video/EML%20GOALS.mp4',
          previewTime: 0.5,
        },
        {
          id: 'goals-2',
          index: '02',
          title: 'Competition & Goals',
          subtitle: 'From the heart of the matches',
          durationSeconds: 31,
          src: '/video/EML%20ADV2.mp4',
          previewTime: 2.0,
        },
      ],
    },
    oneLine: {
      num: '30',
      rest: ' minutes of play separate a team that participates from a team that lifts the shield.',
    },
    register: {
      label: 'Register',
      discountPrefix: '',
      discountNum: '30%',
      discountSuffix: ' off team entry right now.',
      currency: 'EGP',
      primaryCta: 'Reserve on WhatsApp',
      secondaryCta: 'Second WhatsApp line',
      numbersLabel: 'Reservation lines:',
      meta: 'Fee covers the full squad. Official tournament kit provided for every team.',
    },
    footer: {
      arena: 'Champions Arena',
      navAria: 'Footer links',
      links: [
        { href: '#categories', label: 'Divisions' },
        { href: '#prizes', label: 'Prizes' },
        { href: '#register', label: 'Register' },
      ],
    },
    media: {
      prevVideo: 'Previous video',
      nextVideo: 'Next video',
      secondsUnit: 'seconds',
      playVideo: 'Play video',
      play: 'Play',
      pause: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit fullscreen',
      seekBar: 'Seek bar',
    },
  },
};
