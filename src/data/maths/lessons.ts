import type {UnitLesson} from '../../types/curriculum';

export const maUnit05: UnitLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: 'Division · భాగహారం',
  subtitle: 'TB & WB Practice — Equal sharing, remainders, even & odd',
  month: 'November',
  pages: 'TB pp. 2–41',
  focusBadge: '÷ Sharing · Even/Odd',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Division Facts',
      emoji: '💐',
      block: {
        type: 'info-cards',
        title: 'Terms & Equal Sharing (TB pp. 2–5)',
        subtitle: 'Dividend ÷ Divisor = Quotient (with Remainder).',
        cards: [
          {title: '18 ÷ 6 = 3', subtitle: '18 roses, 6 per bouquet → 3 bouquets', emoji: '💐', speak: 'Eighteen divided by six equals three.'},
          {title: '35 ÷ 7 = 5', subtitle: 'Sudheer’s 35 apples in 7 trays → 5 each', emoji: '🍎', speak: 'Thirty five divided by seven equals five.'},
          {title: '36 ÷ 6 = 6', subtitle: '36 oranges in 6 trays → 6 each', emoji: '🍊', speak: 'Thirty six divided by six equals six.'},
          {title: '50 ÷ 5 = 10', subtitle: '50 mangoes in 5 trays → 10 each', emoji: '🥭', speak: 'Fifty divided by five equals ten.'},
          {title: '32 ÷ 4 = 8', subtitle: '32 pineapples in 4 trays → 8 each', emoji: '🍍', speak: 'Thirty two divided by four equals eight.'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Sort Even & Odd',
      emoji: '🎯',
      block: {
        type: 'sort',
        title: 'Classify Even & Odd Numbers (TB p. 38)',
        instruction: 'Check the ones place digit (0,2,4,6,8 = Even; 1,3,5,7,9 = Odd).',
        buckets: [
          {id: 'even', label: 'Even (సరి)'},
          {id: 'odd', label: 'Odd (బేసి)'},
        ],
        items: [
          {id: 'e1', label: '396', bucketId: 'even'},
          {id: 'e2', label: '784', bucketId: 'even'},
          {id: 'e3', label: '898', bucketId: 'even'},
          {id: 'o1', label: '495', bucketId: 'odd'},
          {id: 'o2', label: '893', bucketId: 'odd'},
          {id: 'o3', label: '747', bucketId: 'odd'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Exercise Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Division Practice Quiz (TB pp. 36–40)',
        questions: [
          {id: 'q1', prompt: '55 ÷ 55 = ?', options: ['0', '1', '55', '11'], correctIndex: 1},
          {id: 'q2', prompt: '175 ÷ 5 = ?', options: ['25', '35', '45', '30'], correctIndex: 1},
          {id: 'q3', prompt: 'How many benches are needed for 36 boys if 4 sit on each bench?', options: ['8', '9', '10', '7'], correctIndex: 1},
          {id: 'q4', prompt: 'The cost of 9 mangoes is ₹45. Cost of 1 mango is:', options: ['₹4', '₹5', '₹6', '₹7'], correctIndex: 1},
          {id: 'q5', prompt: 'Estimate: 73 marbles shared equally by 4 children ≈ ?', options: ['50', '20', '70'], correctIndex: 1},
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
  subtitle: 'Half (1/2), Quarter (1/4) & Equal Groups (TB pp. 42–67)',
  month: 'December',
  pages: 'TB pp. 42–67',
  focusBadge: '1/2 · 1/4 · Equal Parts',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Match Fractions',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Half & Quarter Relationships (TB p. 54)',
        instruction: 'Connect each fraction expression to its equal value.',
        pairs: [
          {id: 'f1', left: '1/2', right: 'సగం (Half)'},
          {id: 'f2', left: '1/4', right: 'పావు (Quarter)'},
          {id: 'f3', left: '2 Quarters', right: '1 Half (సగం)'},
          {id: 'f4', left: '4 Quarters', right: '1 Whole (పూర్తి)'},
          {id: 'f5', left: '1/2 of 6 dosas', right: '3 dosas'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Fractions Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Fractions Check (TB p. 66)',
        questions: [
          {id: 'q1', prompt: '8 chocolates shared equally by 4 children. Each gets:', options: ['1', '2 (1/4 of 8)', '4 (1/2 of 8)'], correctIndex: 1},
          {id: 'q2', prompt: 'Half part of 100 is:', options: ['25', '50', '75', '10'], correctIndex: 1},
          {id: 'q3', prompt: 'How many pieces of 1/7 make 1 whole?', options: ['5', '6', '7', '8'], correctIndex: 2},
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
  subtitle: 'Tally marks, Village Fair tables & Balloon Shooting (TB pp. 68–85)',
  month: 'December',
  pages: 'TB pp. 68–85',
  focusBadge: 'Tally · Tables',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Toy Table Quiz',
      emoji: '📊',
      block: {
        type: 'quiz',
        title: 'Ramana’s Toy Table (TB p. 70)',
        instruction: 'Car: 3 | Rocket: 2 | Teddy bear: 6 | Ball: 5 | Aeroplane: 3',
        questions: [
          {id: 'q1', prompt: 'Which toy was selected MOST in number?', options: ['Car (3)', 'Teddy bear (6)', 'Ball (5)'], correctIndex: 1},
          {id: 'q2', prompt: 'Which toy was selected LEAST in number?', options: ['Rocket (2)', 'Aeroplane (3)', 'Car (3)'], correctIndex: 0},
          {id: 'q3', prompt: 'What is the total number of toys?', options: ['15', '17', '19', '20'], correctIndex: 2},
        ],
      },
    },
    {
      id: 's2',
      label: 'Balloon Shooting Quiz',
      emoji: '🎈',
      block: {
        type: 'quiz',
        title: 'Balloon Shooting Results (TB p. 76)',
        instruction: 'Father: 3 | Ramana: 2 | Sai: 4 | Kavya: 1 | Srikari: 2',
        questions: [
          {id: 'b1', prompt: 'Who shot the highest number of balloons?', options: ['Father (3)', 'Sai (4)', 'Ramana (2)'], correctIndex: 1},
          {id: 'b2', prompt: 'Who shot the same number of balloons?', options: ['Father & Sai', 'Ramana & Srikari', 'Sai & Kavya'], correctIndex: 1},
          {id: 'b3', prompt: 'How many more balloons did Sai shoot than Srikari?', options: ['1', '2', '3'], correctIndex: 1},
        ],
      },
    },
  ],
};

export const maUnit08: UnitLesson = {
  id: 'ma-c3-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Geometry · జ్యామితి',
  subtitle: 'Top/Front/Side views, 3D & 2D shapes, Symmetry (TB pp. 86–111)',
  month: 'Jan–Feb',
  pages: 'TB pp. 86–111',
  focusBadge: 'Views · 3D/2D · Symmetry',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Match 3D Properties',
      emoji: '🧊',
      block: {
        type: 'match',
        title: 'Match Object to Faces, Vertices & Edges (TB p. 108)',
        instruction: 'Connect each 3D object to its exact properties.',
        pairs: [
          {id: 'g1', left: 'Birthday cap (Cone)', right: '2 faces, 1 vertex, 1 edge'},
          {id: 'g2', left: 'Dice / Brick (Cube/Cuboid)', right: '6 faces, 8 vertices, 12 edges'},
          {id: 'g3', left: 'Battery (Cylinder)', right: '3 faces, 0 vertices, 2 edges'},
          {id: 'g4', left: 'Football (Sphere)', right: '1 face, 0 vertices, 0 edges'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Sort 2D Shapes',
      emoji: '🔷',
      block: {
        type: 'sort',
        title: 'Identify 2D Shape by Tracing (TB p. 102)',
        instruction: 'Sort real-world objects into Rectangle, Square or Triangle.',
        buckets: [
          {id: 'rect', label: 'Rectangle'},
          {id: 'sq', label: 'Square'},
          {id: 'tri', label: 'Triangle'},
        ],
        items: [
          {id: 't1', label: 'Matchbox', bucketId: 'rect'},
          {id: 't2', label: 'Textbook', bucketId: 'rect'},
          {id: 't3', label: 'Dice face', bucketId: 'sq'},
          {id: 't4', label: 'Chessboard', bucketId: 'sq'},
          {id: 't5', label: 'Samosa', bucketId: 'tri'},
          {id: 't6', label: 'Joker cap shadow', bucketId: 'tri'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Geometry Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Views, Shapes & Symmetry Quiz (TB pp. 86–110)',
        questions: [
          {id: 'q1', prompt: 'In a square, are all 4 sides equal?', options: ['Yes', 'No'], correctIndex: 0},
          {id: 'q2', prompt: 'How many sides and corners does a triangle have?', options: ['4', '3', '5'], correctIndex: 1},
          {id: 'q3', prompt: 'Which ancient stupa in Andhra Pradesh shows symmetry in TB p. 104?', options: ['Amaravati Stupa', 'Charminar', 'Taj Mahal'], correctIndex: 0},
          {id: 'q4', prompt: 'Where two faces of a 3D box meet is called an:', options: ['Edge', 'Vertex', 'Shadow'], correctIndex: 0},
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
  subtitle: 'Length (cm, m), Weight (g, kg), Capacity (mL, L) & Time (TB pp. 112–151)',
  month: 'Feb–Mar',
  pages: 'TB pp. 112–151',
  focusBadge: 'Length · Weight · Capacity · Time',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Units',
      emoji: '📏',
      block: {
        type: 'sort',
        title: 'Choose Suitable Unit (g / kg / cm / m / L / mL)',
        instruction: 'Sort each item from Ramani’s Birthday unit into Length, Weight or Capacity.',
        buckets: [
          {id: 'len', label: 'Length (cm/m)'},
          {id: 'wt', label: 'Weight (g/kg)'},
          {id: 'cap', label: 'Capacity (mL/L)'},
        ],
        items: [
          {id: 'u1', label: 'Pencil (cm)', bucketId: 'len'},
          {id: 'u2', label: 'Height of building (m)', bucketId: 'len'},
          {id: 'u3', label: 'Besan flour (1 kg)', bucketId: 'wt'},
          {id: 'u4', label: 'Elachi (10 g)', bucketId: 'wt'},
          {id: 'u5', label: 'Water bottle (1 L)', bucketId: 'cap'},
          {id: 'u6', label: 'Cough syrup spoon (5 mL)', bucketId: 'cap'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Match Conversions',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Standard Units & Time Conversions (TB pp. 134–148)',
        instruction: 'Match each measurement to its equal value.',
        pairs: [
          {id: 'm1', left: '1 metre (m)', right: '100 cm'},
          {id: 'm2', left: '1 kilogram (kg)', right: '1000 g'},
          {id: 'm3', left: '1 litre (L)', right: '1000 mL'},
          {id: 'm4', left: '1 foot (ft)', right: '12 inches'},
          {id: 'm5', left: '1 hour (hr)', right: '60 minutes'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Measurements & Time Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Measurements & Time Quiz (TB pp. 112–151)',
        questions: [
          {id: 'q1', prompt: '1 litre = _____ millilitres (mL).', options: ['10', '100', '500', '1000'], correctIndex: 3},
          {id: 'q2', prompt: 'A movie duration is 3 hours. How many minutes is that?', options: ['120 min', '150 min', '180 min', '200 min'], correctIndex: 2},
          {id: 'q3', prompt: 'In 15/10/1931 (Dr. A.P.J. Abdul Kalam’s DOB), month 10 is:', options: ['August', 'September', 'October', 'November'], correctIndex: 2},
          {id: 'q4', prompt: '14 days after 1 August is:', options: ['14 August', '15 August', '16 August'], correctIndex: 1},
          {id: 'q5', prompt: 'What is the time 45 minutes after 8:20?', options: ['8:55', '9:05', '9:15', '9:00'], correctIndex: 1},
        ],
      },
    },
  ],
};
