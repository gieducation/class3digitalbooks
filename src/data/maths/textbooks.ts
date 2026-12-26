import type {TextbookLesson} from '../../types/textbook';

export const maC3U05Tb: TextbookLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: 'Division · భాగహారం',
  subtitle: 'AP SCERT Class 3 · Maths Magic (గణితంతో గమ్మత్తు)',
  pages: 'TB pp. 2–41',
  focusBadge: 'Equal Sharing · Even/Odd',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: '5.1 Bouquets & Terms',
      emoji: '💐',
      card: {
        type: 'domain-map',
        title: '5.1 Colourful Bouquets & Division Terms (pp. 2–5)',
        image: '/images/class3/maths/ma-u05-bouquets.webp',
        imageCaption: '18 roses arranged in bouquets of 6 → 18 ÷ 6 = 3 (TB p. 2)',
        rows: [
          {
            domain: 'Malli & Yadaiah',
            activity: '18 roses, 6 in each bouquet → 18 ÷ 6 = 3 bouquets. “÷” means divided by.',
          },
          {
            domain: 'Dividend (విభాజ్యం)',
            activity: 'The number to be divided (in 24 ÷ 6 = 4, dividend = 24).',
          },
          {
            domain: 'Divisor (విభాజకం)',
            activity: 'The number that divides (in 24 ÷ 6 = 4, divisor = 6).',
          },
          {
            domain: 'Quotient (భాగఫలం)',
            activity: 'The result after division (in 24 ÷ 6 = 4, quotient = 4).',
          },
          {
            domain: 'Remainder (శేషం)',
            activity: 'What remains after division (if 0, it divides exactly / నిశ్శేషంగా).',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: '5.2 Multiplication Link',
      emoji: '✖️',
      card: {
        type: 'domain-map',
        title: '5.2 Relation Between × and ÷ (pp. 6–9)',
        image: '/images/class3/maths/ma-u05-triangles.webp',
        imageCaption: 'Multiplication–Division fact triangles (WB p. 5)',
        rows: [
          {
            domain: '2 Division Facts',
            activity: 'Every multiplication fact gives 2 division facts: 8 × 4 = 32 → 32 ÷ 4 = 8 and 32 ÷ 8 = 4.',
          },
          {
            domain: 'Dividing by 1',
            activity: 'Any number divided by 1 gives the SAME number (20 ÷ 1 = 20, 35 ÷ 1 = 35).',
          },
          {
            domain: 'Dividing by Itself',
            activity: 'Any number divided by itself gives 1 (20 ÷ 20 = 1, 73 ÷ 73 = 1).',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: '5.3–5.4 Word Problems & Jumps',
      emoji: '🐸',
      card: {
        type: 'domain-map',
        title: 'Sudheer Fruit Shop & Jumpy Animals (pp. 12–15)',
        rows: [
          {
            domain: 'Fruit Shop (p. 12)',
            activity: '35 apples ÷ 7 trays = 5 | 36 oranges ÷ 6 trays = 6 | 50 mangoes ÷ 5 trays = 10 | 32 pineapples ÷ 4 trays = 8.',
          },
          {
            domain: 'Jumpy Animals (p. 14)',
            activity: 'Frog jumps 2, Squirrel 3, Rabbit 5, Horse 15, Kangaroo 30 steps. Frog reaches 30 in 30 ÷ 2 = 15 jumps!',
          },
          {
            domain: 'Meeting Points',
            activity: 'At 15: Squirrel, Rabbit & Horse meet. Frog & Squirrel first meet at 6. Rabbit never lands on 18.',
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: '5.5–5.6 Bigger Numbers & Patterns',
      emoji: '🔢',
      card: {
        type: 'domain-map',
        title: 'Division with Remainder, Estimation & Patterns (pp. 16–33)',
        rows: [
          {
            domain: '76 ÷ 3 (p. 18)',
            activity: 'Start from highest place: 7 ÷ 3 = 2 (R1), bring down 6 → 16 ÷ 3 = 5 (R1). Quotient = 25, Remainder = 1.',
          },
          {
            domain: '3-Digit Division (pp. 20–24)',
            activity: '250 ÷ 2 = 125 (R0) | 398 ÷ 4 = 99 (R2) | 305 ÷ 10 = 30 (R5).',
          },
          {
            domain: 'Patterns (p. 26)',
            activity: '8 ÷ 4 = 2 | 80 ÷ 4 = 20 | 800 ÷ 4 = 200. ₹966 shared by 3 children = ₹322 each!',
          },
          {
            domain: 'Estimation (p. 32)',
            activity: '₹97 ÷ 5 ≈ 100 ÷ 5 = ₹20 | 73 marbles ÷ 4 ≈ 20 each | 187 laddoos ÷ 6 ≈ 30 boxes.',
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: 'Even & Odd Numbers',
      emoji: '🎯',
      card: {
        type: 'domain-map',
        title: 'Even & Odd Numbers (సరి & బేసి సంఖ్యలు, pp. 34–37)',
        rows: [
          {
            domain: 'Even Numbers (సరి సంఖ్యలు)',
            activity: 'Divided exactly by 2 (remainder 0). Ones place digit is 0, 2, 4, 6, or 8.',
          },
          {
            domain: 'Odd Numbers (బేసి సంఖ్యలు)',
            activity: 'Leaves remainder 1 when divided by 2. Ones place digit is 1, 3, 5, 7, or 9.',
          },
        ],
      },
    },
    {
      id: 'tb6',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB p. 40)',
        subtitle: 'Solve and check your answers!',
        items: [
          {
            kind: 'mcq',
            id: 'm5-c1',
            number: 1,
            prompt: 'Pattern: 64, 32, 16, ___. What should we do to find the next number?',
            options: [
              {label: 'A) Add 2 to 16'},
              {label: 'B) Multiply 16 with 2'},
              {label: 'C) Divide 16 with 2'},
              {label: 'D) Divide 16 with 8'},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm5-c2',
            number: 2,
            prompt: '___ ÷ 89 = 1. What is the missing number?',
            options: [{label: 'A) 0'}, {label: 'B) 1'}, {label: 'C) 89'}, {label: 'D) 90'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm5-c3',
            number: 3,
            prompt: 'Which operation can check 54 ÷ 9 = ?',
            options: [
              {label: 'A) 54 + 9 = ?'},
              {label: 'B) 54 − ? = 9'},
              {label: 'C) 54 × 9 = ?'},
              {label: 'D) 9 × ? = 54'},
            ],
            correctIndex: 3,
          },
          {
            kind: 'reveal-answer',
            id: 'm5-c4',
            number: 4,
            prompt: 'Puzzle Corner (p. 28): A number was mistakenly multiplied by 2 instead of divided by 2, giving 240. What is the correct answer?',
            answer: 'Number = 240 ÷ 2 = 120. Divided by 2 → 120 ÷ 2 = 60.',
          },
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
  subtitle: 'AP SCERT Class 3 · Maths Magic (గణితంతో గమ్మత్తు)',
  pages: 'TB pp. 42–67',
  focusBadge: 'Half · Quarter · Equal Parts',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Half (1/2) & Quarter (1/4)',
      emoji: '🍕',
      card: {
        type: 'domain-map',
        title: 'Sharing Laddoos, Dosa & Dilpasand (pp. 42–55)',
        image: '/images/class3/maths/ma-u06-fractions.webp',
        imageCaption: 'Sharing equally into halves (1/2) and quarters (1/4) (TB p. 42)',
        rows: [
          {
            domain: 'Half — 1/2 (సగం)',
            activity: 'Arun and Latha fold 1 dosa in the middle into 2 equal parts. Each gets 1/2. Two halves make 1 whole.',
          },
          {
            domain: 'Quarter — 1/4 (పావు భాగం)',
            activity: '4 family members share 1 Dilpasand equally. Each gets 1 out of 4 equal parts = 1/4.',
          },
          {
            domain: 'Half & Quarter Link',
            activity: '2 quarters = 1 half (2/4 = 1/2) | 4 quarters = 1 whole. More equal parts → smaller pieces.',
          },
          {
            domain: 'Groups into Equal Parts',
            activity: '1/2 of 6 dosas = 3 dosas | 1/2 of 8 chocolates = 4 | 1/4 of 8 chocolates = 2.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB p. 66)',
        subtitle: 'Check your understanding of fractions!',
        items: [
          {
            kind: 'mcq',
            id: 'm6-c1',
            number: 1,
            prompt: 'A circle has 8 equal parts and 1 is shaded. How many MORE parts must be shaded to make half?',
            options: [{label: 'A) 1'}, {label: 'B) 2'}, {label: 'C) 3'}, {label: 'D) 4'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm6-c2',
            number: 2,
            prompt: 'A pizza is cut into 4 equal slices. Anu eats 2 slices. What part did she eat?',
            options: [{label: 'A) 1/4'}, {label: 'B) 1/2'}, {label: 'C) 2/1'}, {label: 'D) 4/1'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'm6-c3',
            number: 3,
            prompt: 'Half of 4 = ?, Half of 10 = ?, Half of 100 = ?, _____ pieces of 1/7 make 1 whole.',
            answer: '2, 5, 50, and 7 pieces of 1/7 make 1 whole.',
          },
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
  subtitle: 'AP SCERT Class 3 · Maths Magic (గణితంతో గమ్మత్తు)',
  pages: 'TB pp. 68–85',
  focusBadge: 'Tally Marks · Tables',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Village Fair & Tally Marks',
      emoji: '📊',
      card: {
        type: 'domain-map',
        title: 'Toy Stall & Grandfather’s Tally Marks (pp. 68–75)',
        image: '/images/class3/maths/ma-u07-toys.webp',
        imageCaption: 'Ramana’s Toy Stall at the village fair (TB p. 70)',
        rows: [
          {
            domain: 'Ramana’s Toys (p. 70)',
            activity: 'Car: 3 | Rocket: 2 | Teddy bear: 6 | Ball: 5 | Aeroplane: 3. Total = 19 toys (Most: Teddy bear, Least: Rocket).',
          },
          {
            domain: 'What is a Tally Mark?',
            activity: 'Draw one vertical line (|) for each item. A group of 5 uses 4 vertical lines crossed diagonally.',
          },
          {
            domain: 'Srikari’s Animals (p. 72)',
            activity: 'Cows: 2 (||) | Sheep: 4 (||||) | Goats: 3 (|||) | Buffalos: 5.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Balloon Shooting Table',
      emoji: '🎈',
      card: {
        type: 'domain-map',
        title: 'Balloon Shooting Game Results (TB p. 76)',
        image: '/images/class3/maths/ma-u07-balloons.webp',
        imageCaption: 'Balloon shooting tally chart (TB p. 76)',
        rows: [
          {domain: 'Father', activity: '3 successful shots (|||)'},
          {domain: 'Ramana', activity: '2 successful shots (||)'},
          {domain: 'Sai (Highest!)', activity: '4 successful shots (||||)'},
          {domain: 'Kavya (Lowest)', activity: '1 successful shot (|)'},
          {domain: 'Srikari', activity: '2 successful shots (||) — same as Ramana!'},
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB p. 84)',
        subtitle: 'Read the table and tally marks carefully!',
        items: [
          {
            kind: 'mcq',
            id: 'm7-c1',
            number: 1,
            prompt: 'Car parking Lane 1 shows 4 cars. Which tally mark represents 4?',
            options: [{label: 'A) |||'}, {label: 'B) ||||'}, {label: 'C) |||||'}, {label: 'D) ||||||||'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm7-c2',
            number: 2,
            prompt: 'From p. 84 table (Ice Cream 2, Chocolates 3, Cupcakes 5), which tally shows Chocolates?',
            options: [{label: 'A) ||||| ||||'}, {label: 'B) |||||'}, {label: 'C) |||'}, {label: 'D) ||'}],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

export const maC3U08Tb: TextbookLesson = {
  id: 'ma-c3-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Geometry · జ్యామితి',
  subtitle: 'AP SCERT Class 3 · Maths Magic (గణితంతో గమ్మత్తు)',
  pages: 'TB pp. 86–111',
  focusBadge: 'Views · 3D/2D · Symmetry',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Top, Front & Side Views',
      emoji: '👀',
      card: {
        type: 'domain-map',
        title: 'Viewing Objects from Different Sides (pp. 86–89)',
        image: '/images/class3/maths/ma-u08-views.webp',
        imageCaption: 'Top (T), Side (S) and Front (F) views (WB p. 40)',
        rows: [
          {domain: 'Raju (Front View)', activity: 'Sees the front of the school bag on the table.'},
          {domain: 'Vani (Side View)', activity: 'Sees the side view of the school bag.'},
          {domain: 'Teacher (Top View)', activity: 'Sees the top view looking down from above.'},
        ],
      },
    },
    {
      id: 'tb2',
      label: '3D Shapes & Properties',
      emoji: '🧊',
      card: {
        type: 'domain-map',
        title: 'Faces (ముఖాలు), Edges (అంచులు) & Vertices (శీర్షాలు) (pp. 90–95)',
        image: '/images/class3/maths/ma-u08-3d-shadows.webp',
        imageCaption: '3D objects and their shadows (WB p. 44)',
        rows: [
          {domain: 'Edge & Vertex', activity: 'Where 2 faces meet = Edge (అంచు). Where 2+ edges meet = Corner/Vertex (మూల/శీర్షం).'},
          {domain: 'Cube / Cuboid (dice, brick)', activity: '6 faces, 12 edges, 8 vertices (corners).'},
          {domain: 'Cone (birthday cap)', activity: '2 faces (1 flat + 1 curved), 1 edge, 1 vertex.'},
          {domain: 'Cylinder (battery, bottle)', activity: '3 faces (2 flat + 1 curved), 2 edges, 0 vertices.'},
          {domain: 'Sphere (football)', activity: '1 curved face, 0 edges, 0 vertices.'},
        ],
      },
    },
    {
      id: 'tb3',
      label: '2D Shapes & Stamping',
      emoji: '🔷',
      card: {
        type: 'domain-map',
        title: '2D Shapes from Tracing & Shadows (pp. 96–103)',
        rows: [
          {domain: 'Rectangle (దీర్ఘ చతురస్రం)', activity: '4 sides, 4 corners; opposite sides equal (e.g., toothpaste box, book, matchbox).'},
          {domain: 'Square (చతురస్రం)', activity: '4 sides, 4 corners; ALL 4 sides equal (e.g., face of a dice, chessboard).'},
          {domain: 'Triangle (త్రిభుజం)', activity: '3 sides, 3 corners (e.g., samosa, joker cap shadow).'},
        ],
      },
    },
    {
      id: 'tb4',
      label: 'Symmetry (Amaravati Stupa)',
      emoji: '🏛️',
      card: {
        type: 'listen-story',
        title: 'Symmetry (సౌష్ఠవం) — Amaravati Stupa (pp. 104–107)',
        image: '/images/class3/maths/ma-u08-stupa.webp',
        imageAlt: 'Symmetrical Amaravati Stupa illustration (TB p. 104)',
        prompts: [
          'The Amaravati Stupa in Guntur district (built during the Satavahana period) is famous for its symmetrical design.',
          'Ravi drew half of the Stupa and used a mirror to show his sister Leela the complete symmetrical picture!',
        ],
        story: [
          'A dotted line that divides a picture into two exact equal mirror halves is called a Line of Symmetry (సౌష్ఠవ రేఖ).',
          'Examples: Letter A, letter B, kite, butterfly, and the Amaravati Stupa.',
        ],
      },
    },
    {
      id: 'tb5',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB p. 110)',
        subtitle: 'Check 3D shapes, views and symmetry!',
        items: [
          {
            kind: 'mcq',
            id: 'm8-c1',
            number: 1,
            prompt: 'Identify the 3D shape of a battery cell:',
            options: [{label: 'A) cube'}, {label: 'B) cylinder'}, {label: 'C) sphere'}, {label: 'D) cuboid'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm8-c2',
            number: 2,
            prompt: 'Which shape has only 1 face, 0 edges, and 0 vertices?',
            options: [{label: 'Cube'}, {label: 'Cone'}, {label: 'Sphere'}, {label: 'Cylinder'}],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'm8-c3',
            number: 3,
            prompt: 'How many squares are in a 2×2 square grid (p. 110)?',
            answer: '5 squares (4 small squares + 1 big outer square).',
          },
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
  subtitle: 'AP SCERT Class 3 · Maths Magic (గణితంతో గమ్మత్తు)',
  pages: 'TB pp. 112–151',
  focusBadge: 'Length · Weight · Capacity · Time',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Length (m, cm, ft, in)',
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: 'Ramani’s Birthday — Measuring Length (pp. 112–121)',
        image: '/images/class3/maths/ma-u09-pencils.webp',
        imageCaption: 'Measuring pencils on a cm ruler (WB p. 56): Red 10, Green 3, Orange 6, Brown 4, Blue 6 cm',
        rows: [
          {
            domain: 'Why Standard Units?',
            activity: 'A flower-mala measured 4 cubits (flower seller), 7 cubits (Ramani), and 5 cubits (mother)! We need standard units.',
          },
          {
            domain: 'Metre & Centimetre',
            activity: '1 m = 100 cm. Shorter lengths: cm (15 cm / 30 cm scale). Larger lengths: m (metre tape). Cricket bat ≈ 1 m.',
          },
          {
            domain: 'Feet & Inches',
            activity: '1 foot = 12 inches. Used for shoe sizes (e.g., 6 inches) and height (e.g., 3 feet 8 inches).',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Weight (kg, g)',
      emoji: '⚖️',
      card: {
        type: 'domain-map',
        title: 'Weight & Different Balances (pp. 122–129)',
        image: '/images/class3/maths/ma-u09-race.webp',
        imageCaption: '100 m running race positions (WB p. 60)',
        rows: [
          {
            domain: 'Laddoo Ingredients',
            activity: 'Kilograms (kg): Besan flour 1 kg, Sugar 1 kg. Grams (g): Elachi 10 g, Cashew 100 g, Kismis 100 g, Ghee 200 g.',
          },
          {
            domain: 'Standard Rule',
            activity: '1 kg = 1000 g. Weighing stones: 50 g, 100 g, 200 g, 500 g, 1 kg, 5 kg, 10 kg.',
          },
          {
            domain: 'Types of Balances',
            activity: 'Pan balance (provision/vegetable shops), spring scale (newspapers), digital scale (malls/sweet shops/hospitals).',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Capacity (L & mL)',
      emoji: '🥤',
      card: {
        type: 'domain-map',
        title: 'Capacity — Litres & Millilitres (pp. 130–135)',
        image: '/images/class3/maths/ma-u09-pots.webp',
        imageCaption: 'Comparing capacities: Pot A (12 L) & Pot B (24 L) (WB p. 70)',
        rows: [
          {
            domain: 'Meaning & Standard Rule',
            activity: 'The amount of liquid a vessel can hold is its capacity. 1 Litre (L) = 1000 Millilitres (mL).',
          },
          {
            domain: 'Compare Capacities (p. 133)',
            activity: 'Water bottle ≈ 1 L | Water pot ≈ 5 L | Bucket ≈ 20 L | Overhead Sintex tank ≈ 500 L.',
          },
          {
            domain: 'Small Liquids in mL (pp. 134–135)',
            activity: 'A spoon holds ≈ 5 mL. Use measuring jars (100–500 mL) for shampoo sachet, coconut oil, milk packet, buttermilk & repellent refill.',
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: 'Time & Calendar',
      emoji: '📅',
      card: {
        type: 'domain-map',
        title: 'Calendar & Birth Certificate (pp. 136–139)',
        image: '/images/class3/maths/ma-u09-cal2020.webp',
        imageCaption: 'August 2020 calendar reading practice (WB p. 74)',
        rows: [
          {
            domain: 'July 2027 Calendar (p. 136)',
            activity: 'June ends on 30th → next day is July 1! Find Sundays, Wednesdays, 3 days after July 22 (July 25) and August 1.',
          },
          {
            domain: 'Dr. A.P.J. Abdul Kalam (p. 138)',
            activity: 'Born: 15/10/1931 (Rameswaram, Tamil Nadu). Month 10 = October. Age on 15/10/2025 = 94 years. 11th President of India (2002–2007).',
          },
          {
            domain: 'Project Work (p. 140)',
            activity: 'Record birthdays of Mahatma Gandhi, Dr. B.R. Ambedkar, Pingali Venkaiah & Potti Sri Ramulu.',
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: 'Reading the Clock',
      emoji: '🕒',
      card: {
        type: 'domain-map',
        title: 'Clock — Hours & Minutes (pp. 140–147)',
        image: '/images/class3/maths/ma-u09-clocks.webp',
        imageCaption: 'Reading analog clock faces (WB p. 78)',
        rows: [
          {
            domain: 'Clock Hands',
            activity: 'Short hand shows Hours (గంటలు). Long hand shows Minutes (నిమిషాలు). 1 hour = 60 minutes | 1 day = 24 hours.',
          },
          {
            domain: 'Convert Hours to Minutes',
            activity: '1 hr = 60 min | 2 hr = 120 min | 5 hr = 300 min | 10 hr = 600 min | 24 hr (1 day) = 1440 min.',
          },
          {
            domain: 'Count by 5s (pp. 142–144)',
            activity: 'Between 8 & 9 with long hand at 6 → 6 × 5 = 30 min → 08:30. Long hand at 5 → 07:25 | at 2 → 06:10 | at 4 → 08:20.',
          },
          {
            domain: 'Exact Minute Marks (p. 146)',
            activity: 'Each small tick = 1 minute. Between 5 & 6 at 2nd tick → 25 + 2 = 27 min → 09:27. At 2 + 3 ticks → 07:13.',
          },
        ],
      },
    },
    {
      id: 'tb6',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Exercise-1 & Improve Your Learning (TB pp. 148–151)',
        subtitle: 'Check length, weight, capacity, dates and clocks!',
        items: [
          {
            kind: 'mcq',
            id: 'm9-c1',
            number: 1,
            prompt: 'A shopkeeper uses _____ to measure weights. (p. 150)',
            options: [
              {label: 'A) Clock'},
              {label: 'B) Measuring Tape'},
              {label: 'C) Weighing Machine'},
              {label: 'D) Ruler'},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm9-c2',
            number: 2,
            prompt: 'A water can holds 15 litres. How many 500 mL bottles can be filled from it? (p. 150)',
            options: [{label: 'A) 32'}, {label: 'B) 34'}, {label: 'C) 30'}, {label: 'D) 36'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm9-c3',
            number: 3,
            prompt: 'School prayer starts at 9:00 AM and lasts 15 minutes. What is the time now? (p. 150)',
            options: [{label: 'A) 9:05'}, {label: 'B) 9:15'}, {label: 'C) 9:30'}, {label: 'D) 9:45'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'm9-c4',
            number: 4,
            prompt: 'Quick Checks (pp. 148–151): 200 cm = ? m | 950 cm ribbon → how many 1 m ribbons? | 1 kg cotton vs 1000 g rice | 3 hours = ? min | Independence Day (DD/MM/YYYY) | 100 cm shelf = ? m',
            answer: '2 m | 9 full ribbons (50 cm left) | Both are equal weight (1 kg = 1000 g) | 180 minutes | 15/08/1947 | 1 m. (Note: p. 148 English Q3 uses 50 L → 100 packets of 500 mL; p. 149 Telugu uses 10 L → 20 packets.)',
          },
        ],
      },
    },
  ],
};
