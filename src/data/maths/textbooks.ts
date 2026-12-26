import type {TextbookLesson} from '../../types/textbook';

export const maC3U05Tb: TextbookLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: 'Division · భాగహారం',
  subtitle: 'AP SCERT Class 3 · Maths Magic',
  pages: 'TB pp. 2–26',
  focusBadge: 'Equal Sharing',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Concept Map',
      emoji: '🗺️',
      card: {
        type: 'domain-map',
        title: 'Understanding Division (భాగహారం)',
        rows: [
          {domain: 'Equal Sharing', activity: 'Share 12 chocolates equally among 3 friends → 12 ÷ 3 = 4.'},
          {domain: 'Repeated Subtraction', activity: 'Subtract the same number until zero remains.'},
          {domain: 'Multiplication Link', activity: 'Since 3 × 4 = 12, we know 12 ÷ 3 = 4.'},
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Check',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Division Check',
        subtitle: 'Solve carefully!',
        items: [
          {kind: 'mcq', id: 'c1', number: 1, prompt: '18 ÷ 2 = ?', options: [{label: '8'}, {label: '9'}, {label: '10'}], correctIndex: 1},
          {kind: 'reveal-answer', id: 'c2', number: 2, prompt: 'What is 30 ÷ 5?', answer: '6'},
        ],
      },
    },
  ],
};

export const maC3U06Tb: TextbookLesson = {
  id: 'ma-c3-u06',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Fractions · భిన్నాలు',
  subtitle: 'AP SCERT Class 3 · Maths Magic',
  pages: 'TB pp. 27–52',
  focusBadge: 'Half · Quarter',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Concept Map',
      emoji: '🍕',
      card: {
        type: 'domain-map',
        title: 'Equal Parts of a Whole',
        rows: [
          {domain: '1/2 (Half / సగం)', activity: 'Divide one whole into 2 equal parts and take 1 part.'},
          {domain: '1/4 (Quarter / పావు)', activity: 'Divide one whole into 4 equal parts and take 1 part.'},
          {domain: 'Equal Parts Rule', activity: 'All parts in a fraction must be of the exact same size.'},
        ],
      },
    },
  ],
};

export const maC3U07Tb: TextbookLesson = {
  id: 'ma-c3-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling · దత్తాంశ నిర్వహణ',
  subtitle: 'AP SCERT Class 3 · Maths Magic',
  pages: 'TB pp. 53–72',
  focusBadge: 'Pictographs',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Guide',
      emoji: '📊',
      card: {
        type: 'domain-map',
        title: 'Collecting & Reading Data',
        rows: [
          {domain: 'Tally Marks', activity: 'Group counts in fives so counting is quick and neat.'},
          {domain: 'Pictograph', activity: 'Use small pictures or icons to show how many items.'},
        ],
      },
    },
  ],
};

export const maC3U08Tb: TextbookLesson = {
  id: 'ma-c3-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Time & Money · కాలం & డబ్బు',
  subtitle: 'AP SCERT Class 3 · Maths Magic',
  pages: 'TB pp. 73–102',
  focusBadge: 'Clock · Rupees',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Guide',
      emoji: '🕒',
      card: {
        type: 'domain-map',
        title: 'Clock & Currency Essentials',
        rows: [
          {domain: 'Short Hand', activity: 'Shows the HOUR (గంటలు).'},
          {domain: 'Long Hand', activity: 'Shows the MINUTES (నిమిషాలు).'},
          {domain: 'Indian Money', activity: '₹1 = 100 paise. Common notes: ₹10, ₹20, ₹50, ₹100, ₹500.'},
        ],
      },
    },
  ],
};

export const maC3U09Tb: TextbookLesson = {
  id: 'ma-c3-u09',
  subject: 'maths',
  number: 'Unit 9',
  title: 'Measurements · కొలతలు',
  subtitle: 'AP SCERT Class 3 · Maths Magic',
  pages: 'TB pp. 103–130',
  focusBadge: 'Length · Weight · Volume',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Guide',
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: 'Standard Units of Measurement',
        rows: [
          {domain: 'Length (పొడవు)', activity: '1 m = 100 cm (scale / measuring tape)'},
          {domain: 'Weight (బరువు)', activity: '1 kg = 1000 g (weighing balance)'},
          {domain: 'Capacity (పరిమాణం)', activity: '1 l = 1000 ml (measuring jar)'},
        ],
      },
    },
  ],
};
