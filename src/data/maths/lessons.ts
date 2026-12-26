import type {UnitLesson} from '../../types/curriculum';

export const maUnit05: UnitLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: 'Division · భాగహారం',
  subtitle: 'Equal sharing and equal grouping (సమానంగా పంచడం)',
  month: 'November',
  pages: 'TB pp. 2–26 · WB pp. 2–12',
  focusBadge: '÷ Sharing · Grouping',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sharing Concepts',
      emoji: '🍬',
      block: {
        type: 'info-cards',
        title: 'Division means Equal Sharing',
        subtitle: 'సమానంగా పంచడాన్ని భాగహారం (Division) అంటారు.',
        cards: [
          {title: '12 ÷ 3 = 4', subtitle: '12 sweets shared equally by 3 friends → 4 each', emoji: '🍬', speak: 'Twelve divided by three equals four.'},
          {title: '10 ÷ 2 = 5', subtitle: '10 apples in 2 equal baskets → 5 each', emoji: '🍎', speak: 'Ten divided by two equals five.'},
          {title: '20 ÷ 4 = 5', subtitle: '20 pencils in 4 boxes → 5 pencils per box', emoji: '✏️', speak: 'Twenty divided by four equals five.'},
          {title: '15 ÷ 5 = 3', subtitle: '15 flowers in 5 garlands → 3 flowers each', emoji: '🌸', speak: 'Fifteen divided by five equals three.'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Match Facts',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Division Facts (భాగహార జతలు)',
        instruction: 'Match each division problem to its answer.',
        pairs: [
          {id: 'd1', left: '16 ÷ 4', right: '4'},
          {id: 'd2', left: '18 ÷ 3', right: '6'},
          {id: 'd3', left: '24 ÷ 6', right: '4'},
          {id: 'd4', left: '35 ÷ 5', right: '7'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Division Practice Quiz',
        questions: [
          {
            id: 'q1',
            prompt: '20 mangoes are shared equally among 5 children. How many does each child get?',
            options: ['3', '4', '5', '6'],
            correctIndex: 1,
            explanation: '20 ÷ 5 = 4 mangoes each.',
          },
          {
            id: 'q2',
            prompt: 'What is 28 ÷ 4?',
            options: ['6', '7', '8', '9'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'Which symbol represents Division?',
            options: ['+', '−', '×', '÷'],
            correctIndex: 3,
          },
        ],
      },
    },
  ],
};

export const maUnit06: UnitLesson = {
  id: 'ma-c3-u06',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Fractions · భిన్నాలు',
  subtitle: 'Parts of a whole — Half (1/2), Quarter (1/4), Third (1/3)',
  month: 'December',
  pages: 'TB pp. 27–52 · WB pp. 13–22',
  focusBadge: '1/2 · 1/4 · Equal Parts',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Fraction Basics',
      emoji: '🍕',
      block: {
        type: 'info-cards',
        title: 'Parts of a Whole (సంపూర్ణంలో భాగాలు)',
        cards: [
          {title: '1/2 — Half (సగం)', subtitle: '1 out of 2 equal parts', emoji: '🌗', speak: 'One half means one out of two equal parts.'},
          {title: '1/3 — One-Third (మూడో వంతు)', subtitle: '1 out of 3 equal parts', emoji: '🍰', speak: 'One third means one out of three equal parts.'},
          {title: '1/4 — Quarter (పావు)', subtitle: '1 out of 4 equal parts', emoji: '🍕', speak: 'One quarter means one out of four equal parts.'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Match Telugu-English',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Fraction & Name',
        instruction: 'Connect each fraction symbol with its meaning.',
        pairs: [
          {id: 'f1', left: '1/2', right: 'సగం (Half)'},
          {id: 'f2', left: '1/4', right: 'పావు (Quarter)'},
          {id: 'f3', left: '3/4', right: 'ముప్పావు (Three-fourths)'},
          {id: 'f4', left: '1/3', right: 'మూడో వంతు (One-third)'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Fractions Quiz',
        questions: [
          {
            id: 'q1',
            prompt: 'A roti is cut into 4 equal pieces. You eat 1 piece. What fraction did you eat?',
            options: ['1/2', '1/3', '1/4', '1/5'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'How many halves (1/2) make ONE whole?',
            options: ['1', '2', '3', '4'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

export const maUnit07: UnitLesson = {
  id: 'ma-c3-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling · దత్తాంశ నిర్వహణ',
  subtitle: 'Counting, tally marks and reading simple pictographs',
  month: 'January',
  pages: 'TB pp. 53–72 · WB pp. 23–30',
  focusBadge: 'Tally · Pictographs',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Patterns',
      emoji: '🔷',
      block: {
        type: 'patterns',
        title: 'Complete the Number & Shape Patterns',
        instruction: 'Observe the rule and choose what comes next.',
        items: [
          {id: 'pt1', prompt: 'Skip count by 5s:', sequence: ['5', '10', '15', '20', '?'], options: ['22', '25', '30'], correctIndex: 1},
          {id: 'pt2', prompt: 'Shape pattern:', sequence: ['🔴', '🔵', '🔴', '🔵', '?'], options: ['🟢', '🔴', '🟡'], correctIndex: 1},
          {id: 'pt3', prompt: 'Skip count by 10s:', sequence: ['10', '20', '30', '?'], options: ['35', '40', '50'], correctIndex: 1},
        ],
      },
    },
    {
      id: 's2',
      label: 'Data Quiz',
      emoji: '📊',
      block: {
        type: 'quiz',
        title: 'Read the Fruit Pictograph',
        instruction: 'Apples: 🍎🍎🍎🍎  |  Mangoes: 🥭🥭🥭  |  Bananas: 🍌🍌🍌🍌🍌',
        questions: [
          {
            id: 'q1',
            prompt: 'Which fruit is the MOST in number?',
            options: ['Apples (4)', 'Mangoes (3)', 'Bananas (5)'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'How many total fruits are shown?',
            options: ['10', '11', '12', '13'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

export const maUnit08: UnitLesson = {
  id: 'ma-c3-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Time & Money · కాలం & డబ్బు',
  subtitle: 'Reading the clock and shopping with rupees',
  month: 'February',
  pages: 'TB pp. 73–102 · WB pp. 31–44',
  focusBadge: 'Clock · Rupees',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Clock Practice',
      emoji: '🕒',
      block: {
        type: 'clock-practice',
        title: 'Read the Clock (గడియారం చూద్దాం)',
        instruction: 'Check the hour and minute hands carefully.',
        tasks: [
          {id: 't1', hour: 9, minute: 0, second: 0, prompt: 'School assembly time (Morning)'},
          {id: 't2', hour: 12, minute: 30, second: 0, prompt: 'Lunch break time'},
          {id: 't3', hour: 3, minute: 30, second: 0, prompt: 'Games period time'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Money Shop',
      emoji: '🪙',
      block: {
        type: 'shop',
        title: 'School Stationery Shop (దుకాణం ఆట)',
        instruction: 'Add the prices to find the total bill.',
        catalog: [
          {name: 'Pencil', price: 5, emoji: '✏️'},
          {name: 'Eraser', price: 3, emoji: '🧽'},
          {name: 'Notebook', price: 20, emoji: '📓'},
          {name: 'Sharpener', price: 7, emoji: '✂️'},
        ],
        questions: [
          {prompt: 'Buy 1 Pencil + 1 Eraser:', items: ['Pencil', 'Eraser'], answer: 8},
          {prompt: 'Buy 1 Notebook + 1 Pencil:', items: ['Notebook', 'Pencil'], answer: 25},
        ],
      },
    },
    {
      id: 's3',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Time & Money Quiz',
        questions: [
          {id: 'q1', prompt: 'How many minutes are in 1 hour?', options: ['30', '45', '60', '100'], correctIndex: 2},
          {id: 'q2', prompt: 'How many paise make 1 Rupee?', options: ['10', '50', '100', '200'], correctIndex: 2},
        ],
      },
    },
  ],
};

export const maUnit09: UnitLesson = {
  id: 'ma-c3-u09',
  subject: 'maths',
  number: 'Unit 9',
  title: 'Measurements · కొలతలు',
  subtitle: 'Length (cm, m), Weight (g, kg) and Capacity (ml, l)',
  month: 'March',
  pages: 'TB pp. 103–130 · WB pp. 45–58',
  focusBadge: 'cm/m · g/kg · ml/l',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Units',
      emoji: '📏',
      block: {
        type: 'sort',
        title: 'Sort Items by Measurement Type',
        instruction: 'Choose Length, Weight or Capacity for each item.',
        buckets: [
          {id: 'len', label: '📏 Length (పొడవు)'},
          {id: 'wt', label: '⚖️ Weight (బరువు)'},
          {id: 'cap', label: '🥤 Capacity (పరిమాణం)'},
        ],
        items: [
          {id: 'u1', label: 'Pencil (cm)', bucketId: 'len', emoji: '✏️'},
          {id: 'u2', label: 'Rice bag (kg)', bucketId: 'wt', emoji: '🌾'},
          {id: 'u3', label: 'Milk bottle (l)', bucketId: 'cap', emoji: '🥛'},
          {id: 'u4', label: 'Cloth ribbon (m)', bucketId: 'len', emoji: '🎀'},
          {id: 'u5', label: 'Juice box (ml)', bucketId: 'cap', emoji: '🧃'},
          {id: 'u6', label: 'Apples (kg)', bucketId: 'wt', emoji: '🍎'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Measurements Quiz',
        questions: [
          {id: 'q1', prompt: '1 metre = _____ centimetres.', options: ['10', '50', '100', '1000'], correctIndex: 2},
          {id: 'q2', prompt: 'Which unit is best to measure milk in a bucket?', options: ['cm', 'kg', 'litre (l)', 'minute'], correctIndex: 2},
          {id: 'q3', prompt: '1 kilogram = _____ grams.', options: ['100', '500', '1000', '10'], correctIndex: 2},
        ],
      },
    },
  ],
};
