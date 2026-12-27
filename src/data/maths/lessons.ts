import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const maUnit05: UnitLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: bi('Division', 'భాగహారం'),
  subtitle: bi(
    'TB (pp. 2–41) & WB W1–W10 + Self Assessment (pp. 2–23)',
    'పాఠ్యపుస్తకం (2–41) & వర్క్‌బుక్ W1–W10 + స్వీయ మదింపు (2–23)',
  ),
  month: 'November',
  pages: 'TB pp. 2–41 · WB pp. 2–23',
  focusBadge: '÷ W1–W10 · SA · Even/Odd',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('W1–W2: Grouping & Facts', 'W1–W2: సమూహాలు & వాక్యాలు'),
      emoji: '💐',
      block: {
        type: 'info-cards',
        title: bi(
          'Equal Grouping & Multiplication–Division Link (WB W1–W2, pp. 2–4)',
          'సమాన సమూహాలు & గుణకార–భాగహార సంబంధం (WB W1–W2, పేజీలు 2–4)',
        ),
        subtitle: bi(
          'Tap any card to listen! Dividend ÷ Divisor = Quotient (with Remainder).',
          'వినడానికి కార్డును నొక్కండి! విభాజ్యం ÷ విభాజకం = భాగఫలం (శేషంతో).',
        ),
        image: '/images/class3/maths/ma-u05-bouquets.webp',
        cards: [
          {
            title: '10 ÷ 2 = 5',
            subtitle: bi('W1a: 10 pens in groups of 2 → 5 groups', 'W1అ: 10 పెన్నులను 2 చొప్పున → 5 సమూహాలు'),
            emoji: '🖊️',
            speak: bi('Ten divided by two equals five.', 'పది భాగించబడింది రెండు సమానం ఐదు.'),
          },
          {
            title: '8 ÷ 4 = 2',
            subtitle: bi('W1b: 8 books in groups of 4 → 2 groups', 'W1ఆ: 8 పుస్తకాలను 4 చొప్పున → 2 సమూహాలు'),
            emoji: '📚',
            speak: bi('Eight divided by four equals two.', 'ఎనిమిది భాగించబడింది నాలుగు సమానం రెండు.'),
          },
          {
            title: '12 ÷ 6 = 2',
            subtitle: bi('W1c: 12 candies in groups of 6 → 2 groups', 'W1ఇ: 12 చాక్లెట్లను 6 చొప్పున → 2 సమూహాలు'),
            emoji: '🍬',
            speak: bi('Twelve divided by six equals two.', 'పన్నెండు భాగించబడింది ఆరు సమానం రెండు.'),
          },
          {
            title: '10 ÷ 5 = 2',
            subtitle: bi('W1d: 10 basketballs in groups of 5 → 2 groups', 'W1ఈ: 10 బంతులను 5 చొప్పున → 2 సమూహాలు'),
            emoji: '🏀',
            speak: bi('Ten divided by five equals two.', 'పది భాగించబడింది ఐదు సమానం రెండు.'),
          },
          {
            title: '6 × 8 = 48',
            subtitle: bi('W2: 48 ÷ 6 = 8 and 48 ÷ 8 = 6', 'W2: 48 ÷ 6 = 8 మరియు 48 ÷ 8 = 6'),
            emoji: '✖️',
            speak: bi(
              'Six times eight is forty eight, so forty eight divided by six is eight.',
              'ఆరు ఎనిమిదుల నలభై ఎనిమిది, కాబట్టి నలభై ఎనిమిదిని ఆరుతో భాగిస్తే ఎనిమిది.',
            ),
          },
          {
            title: '3 × 9 = 27',
            subtitle: bi('W2: 27 ÷ 3 = 9 and 27 ÷ 9 = 3', 'W2: 27 ÷ 3 = 9 మరియు 27 ÷ 9 = 3'),
            emoji: '🔢',
            speak: bi('Three times nine is twenty seven.', 'మూడు తొమ్మిదుల ఇరవై ఏడు.'),
          },
          {
            title: '8 × 5 = 40',
            subtitle: bi('W2: 40 ÷ 8 = 5 and 40 ÷ 5 = 8', 'W2: 40 ÷ 8 = 5 మరియు 40 ÷ 5 = 8'),
            emoji: '🎯',
            speak: bi('Eight times five is forty.', 'ఎనిమిది ఐదుల నలభై.'),
          },
          {
            title: '7 × 3 = 21',
            subtitle: bi('W2: 21 ÷ 7 = 3 and 21 ÷ 3 = 7', 'W2: 21 ÷ 7 = 3 మరియు 21 ÷ 3 = 7'),
            emoji: '⭐',
            speak: bi('Seven times three is twenty one.', 'ఏడు మూడ్ల ఇరవై ఒకటి.'),
          },
          {
            title: '9 × 4 = 36',
            subtitle: bi('W2: 36 ÷ 9 = 4 and 36 ÷ 4 = 9', 'W2: 36 ÷ 9 = 4 మరియు 36 ÷ 4 = 9'),
            emoji: '🧩',
            speak: bi('Nine times four is thirty six.', 'తొమ్మిది నాలుగుల ముప్పై ఆరు.'),
          },
          {
            title: bi('W2 Blanks (3×5, 4×6, 2×9)', 'W2 ఖాళీలు (3×5, 4×6, 2×9)'),
            subtitle: bi(
              '15÷5=3, 15÷3=5 | 24÷6=4, 24÷4=6 | 18÷2=9, 18÷9=2',
              '15÷5=3, 15÷3=5 | 24÷6=4, 24÷4=6 | 18÷2=9, 18÷9=2',
            ),
            emoji: '✏️',
          },
        ],
      },
    },
    {
      id: 's2',
      label: bi('W3: Fact Triangles', 'W3: వాక్య త్రిభుజాలు'),
      emoji: '🔺',
      block: {
        type: 'match',
        title: bi(
          'Multiplication–Division Fact Triangles (WB W3, p. 5)',
          'గుణకార–భాగహార వాక్యాల త్రిభుజాలు (WB W3, పేజీ 5)',
        ),
        instruction: bi(
          'Match the top total and given corner to the missing corner number.',
          'పై సంఖ్య మరియు ఒక మూల సంఖ్యను మిగిలిన మూల సంఖ్యతో జతపరచండి.',
        ),
        image: '/images/class3/maths/ma-u05-triangles.webp',
        pairs: [
          {
            id: 'ft1',
            left: bi('Top 15, corner 5', 'పై 15, మూల 5'),
            right: bi('3 (5 × 3 = 15)', '3 (5 × 3 = 15)'),
          },
          {
            id: 'ft2',
            left: bi('Top 24, corner 4', 'పై 24, మూల 4'),
            right: bi('6 (4 × 6 = 24)', '6 (4 × 6 = 24)'),
          },
          {
            id: 'ft3',
            left: bi('Top 36, corner 6', 'పై 36, మూల 6'),
            right: bi('6 (6 × 6 = 36)', '6 (6 × 6 = 36)'),
          },
          {
            id: 'ft4',
            left: bi('Top 36, corner 9', 'పై 36, మూల 9'),
            right: bi('4 (9 × 4 = 36)', '4 (9 × 4 = 36)'),
          },
          {
            id: 'ft5',
            left: bi('Top 40, corner 10', 'పై 40, మూల 10'),
            right: bi('4 (10 × 4 = 40)', '4 (10 × 4 = 40)'),
          },
          {
            id: 'ft6',
            left: bi('Top 56, corner 7', 'పై 56, మూల 7'),
            right: bi('8 (7 × 8 = 56)', '8 (7 × 8 = 56)'),
          },
        ],
      },
    },
    {
      id: 's3',
      label: bi('W4–W8: Word Problems', 'W4–W8: పద సమస్యలు'),
      emoji: '📝',
      block: {
        type: 'quiz',
        title: bi(
          '2-Digit & 3-Digit Division Drills (WB W4–W8, pp. 6–15)',
          '2-అంకెల & 3-అంకెల భాగహార సమస్యలు (WB W4–W8, పేజీలు 6–15)',
        ),
        questions: [
          {
            id: 'w4a',
            prompt: bi(
              'W4 Q1: There are 50 children in Class 3 divided into 5 groups. Students in each group?',
              'W4 Q1: 3వ తరగతిలో 50 మంది విద్యార్థులు 5 సమూహాలుగా విభజించబడ్డారు. ఒక్కో సమూహంలో ఎంతమంది?',
            ),
            options: ['8', '10', '12', '5'],
            correctIndex: 1,
            explanation: '50 ÷ 5 = 10.',
          },
          {
            id: 'w4m',
            prompt: bi(
              'W4 Q2: Murari has 36 marbles divided equally among 6 children. How many does each child get?',
              'W4 Q2: మురారి వద్ద 36 గోళీలు ఉన్నాయి. 6 మంది పిల్లలకు సమానంగా పంచితే ఒక్కొక్కరికి ఎన్ని వస్తాయి?',
            ),
            options: ['4', '5', '6', '9'],
            correctIndex: 2,
            explanation: '36 ÷ 6 = 6.',
          },
          {
            id: 'w4b',
            prompt: bi(
              'W4 Q3: 28 children form Kabaddi teams of 7 members each. How many teams?',
              'W4 Q3: 28 మంది పిల్లలతో 7 గురు సభ్యులు గల కబడ్డీ జట్లు ఎన్ని తయారు చేయవచ్చు?',
            ),
            options: ['3', '4', '5', '6'],
            correctIndex: 1,
            explanation: '28 ÷ 7 = 4.',
          },
          {
            id: 'w5a',
            prompt: bi(
              'W5 Q1: Write Quotient (Q) and Remainder (R) for 63 ÷ 5, 49 ÷ 3, and 54 ÷ 4.',
              'W5 Q1: 63 ÷ 5, 49 ÷ 3, 54 ÷ 4 లకు భాగఫలం (Q), శేషం (R) ఎంత?',
            ),
            options: [
              'Q=12 R=3 | Q=16 R=1 | Q=13 R=2',
              'Q=13 R=2 | Q=15 R=4 | Q=12 R=6',
              'Q=11 R=8 | Q=16 R=1 | Q=14 R=2',
            ],
            correctIndex: 0,
            explanation: bi(
              '63 = 5×12 + 3; 49 = 3×16 + 1; 54 = 4×13 + 2.',
              '63 = 5×12 + 3; 49 = 3×16 + 1; 54 = 4×13 + 2.',
            ),
          },
          {
            id: 'w5b',
            prompt: bi(
              'W5 Q2: One lemon costs ₹3. How many lemons can be bought for ₹50 and how much money remains?',
              'W5 Q2: ఒక నిమ్మకాయ ₹3 అయితే ₹50 కు ఎన్ని నిమ్మకాయలు వస్తాయి? మిగిలే సొమ్ము ఎంత?',
            ),
            options: [
              bi('15 lemons, ₹5 left', '15 నిమ్మకాయలు, ₹5 మిగులు'),
              bi('16 lemons, ₹2 left', '16 నిమ్మకాయలు, ₹2 మిగులు'),
              bi('17 lemons, ₹0 left', '17 నిమ్మకాయలు, ₹0 మిగులు'),
            ],
            correctIndex: 1,
            explanation: '50 ÷ 3 = 16 (3 × 16 = 48), ₹50 − ₹48 = ₹2.',
          },
          {
            id: 'w5c',
            prompt: bi(
              'W5 Q3: I am between 30 and 40. Divided by 5 gives remainder 3. Who am I?',
              'W5 Q3: నేను 30 మరియు 40 మధ్య ఉంటాను. 5 తో భాగిస్తే శేషం 3 వస్తుంది. నేను ఎవరిని?',
            ),
            options: ['32', bi('33 or 38', '33 లేదా 38'), '35', '39'],
            correctIndex: 1,
            explanation: '30 + 3 = 33 and 35 + 3 = 38.',
          },
          {
            id: 'w5d',
            prompt: bi(
              'W5 Q4: 74 apples are packed equally in 9 boxes. Apples per box and unpacked?',
              'W5 Q4: 74 ఆపిల్ పండ్లను 9 పెట్టెలలో సమానంగా ఉంచితే ఒక్కో పెట్టెలో ఎన్ని? మిగిలినవి ఎన్ని?',
            ),
            options: [
              bi('8 apples, 2 unpacked', '8 ఆపిల్స్, 2 మిగులు'),
              bi('9 apples, 1 unpacked', '9 ఆపిల్స్, 1 మిగులు'),
              bi('7 apples, 11 unpacked', '7 ఆపిల్స్, 11 మిగులు'),
            ],
            correctIndex: 0,
            explanation: '9 × 8 = 72; 74 − 72 = 2.',
          },
          {
            id: 'w6a1',
            prompt: bi(
              'W6 Q1: 67 ÷ 5, 85 ÷ 4, and 98 ÷ 6 — Quotients and Remainders:',
              'W6 Q1: 67 ÷ 5, 85 ÷ 4, 98 ÷ 6 లకు భాగఫలం & శేషం:',
            ),
            options: [
              'Q=13 R=2 | Q=21 R=1 | Q=16 R=2',
              'Q=12 R=7 | Q=21 R=1 | Q=15 R=8',
              'Q=13 R=2 | Q=20 R=5 | Q=17 R=4',
            ],
            correctIndex: 0,
          },
          {
            id: 'w6a',
            prompt: bi(
              'W6 Q2: I am between 50 and 60. When divided by 7, remainder is 1. Who am I?',
              'W6 Q2: నేను 50 మరియు 60 మధ్య ఉంటాను. 7 తో భాగిస్తే శేషం 1 వస్తుంది. నేను ఎవరిని?',
            ),
            options: ['51', '56', bi('50 or 57', '50 లేదా 57'), '59'],
            correctIndex: 2,
            explanation: '7×7+1 = 50 and 7×8+1 = 57.',
          },
          {
            id: 'w6b',
            prompt: bi(
              'W6 Q3: Teacher bought 75 notebooks and gives 4 to each child. How many children get books & left over?',
              'W6 Q3: టీచర్ 75 పుస్తకాలను ఒక్కొక్కరికి 4 చొప్పున పంచితే ఎంతమందికి అందుతాయి? ఎన్ని మిగులుతాయి?',
            ),
            options: [
              bi('18 children, 3 left', '18 మంది, 3 మిగులు'),
              bi('19 children, 1 left', '19 మంది, 1 మిగులు'),
              bi('17 children, 7 left', '17 మంది, 7 మిగులు'),
            ],
            correctIndex: 0,
            explanation: '4 × 18 = 72; 75 − 72 = 3.',
          },
          {
            id: 'w6c',
            prompt: bi(
              'W6 Q4: How many ₹10 notes and ₹1 coins are there in ₹93?',
              'W6 Q4: ₹93 లో ఎన్ని ₹10 లు మరియు ఎన్ని ₹1 లు ఉంటాయి?',
            ),
            options: [
              bi('9 tens, 3 ones', '9 పదులు, 3 ఒకట్లు'),
              bi('3 tens, 9 ones', '3 పదులు, 9 ఒకట్లు'),
              bi('8 tens, 13 ones', '8 పదులు, 13 ఒకట్లు'),
            ],
            correctIndex: 0,
          },
          {
            id: 'w7a',
            prompt: bi(
              'W7 Q1: 267 ÷ 5, 485 ÷ 6, and 668 ÷ 7 give:',
              'W7 Q1: 267 ÷ 5, 485 ÷ 6, 668 ÷ 7 లకు భాగఫలం & శేషం:',
            ),
            options: [
              'Q=53 R=2 | Q=80 R=5 | Q=95 R=3',
              'Q=52 R=7 | Q=81 R=1 | Q=94 R=10',
              'Q=54 R=3 | Q=79 R=11 | Q=96 R=4',
            ],
            correctIndex: 0,
          },
          {
            id: 'w7b',
            prompt: bi(
              'W7 Q2: When I am multiplied by 9, the product is 729. Who am I?',
              'W7 Q2: నన్ను 9 తో గుణించగా లబ్దం 729 వస్తుంది. నేను ఎవరిని?',
            ),
            options: ['79', '81', '82', '91'],
            correctIndex: 1,
            explanation: '729 ÷ 9 = 81.',
          },
          {
            id: 'w7c',
            prompt: bi(
              'W7 Q3: 648 people are in 9 compartments of a train. People in each compartment?',
              'W7 Q3: 9 బోగీలు గల రైలులో 648 మంది ప్రయాణికులు ఉన్నారు. ఒక్కో బోగీలో ఎంతమంది?',
            ),
            options: ['68', '72', '74', '81'],
            correctIndex: 1,
            explanation: '648 ÷ 9 = 72.',
          },
          {
            id: 'w7d',
            prompt: bi(
              'W7 Q4: Weight of 7 rice bags is 350 kg (all equal). Weight of each bag?',
              'W7 Q4: 7 ధాన్యం బస్తాల బరువు 350 కి.గ్రా. ఒక్కో బస్తా బరువు ఎంత?',
            ),
            options: ['40 kg', '45 kg', '50 kg', '60 kg'],
            correctIndex: 2,
            explanation: '350 ÷ 7 = 50 kg.',
          },
          {
            id: 'w8a',
            prompt: bi(
              'W8 Q1: 767 ÷ 3, 505 ÷ 5, and 630 ÷ 8 give:',
              'W8 Q1: 767 ÷ 3, 505 ÷ 5, 630 ÷ 8 లకు భాగఫలం & శేషం:',
            ),
            options: [
              'Q=255 R=2 | Q=101 R=0 | Q=78 R=6',
              'Q=254 R=5 | Q=11 R=0 | Q=79 R=2',
              'Q=256 R=1 | Q=105 R=0 | Q=77 R=14',
            ],
            correctIndex: 0,
          },
          {
            id: 'w8b',
            prompt: bi(
              'W8 Q2: 365 days in a year, 7 days in a week. How many weeks?',
              'W8 Q2: సంవత్సరానికి 365 రోజులు, వారానికి 7 రోజులు. సంవత్సరంలో ఎన్ని వారాలు?',
            ),
            options: [
              bi('51 weeks, 8 days', '51 వారాలు, 8 రోజులు'),
              bi('52 weeks, 1 day', '52 వారాలు, 1 రోజు'),
              bi('50 weeks, 15 days', '50 వారాలు, 15 రోజులు'),
            ],
            correctIndex: 1,
            explanation: '7 × 52 = 364; 365 − 364 = 1 day.',
          },
          {
            id: 'w8c',
            prompt: bi(
              'W8 Q3 & Q4: 675 apples ÷ 5 cartons | A boy reads 7 pages/day → days for 350 pages?',
              'W8 Q3 & Q4: 675 ఆపిల్స్ ÷ 5 పెట్టెలు | రోజుకు 7 పేజీలు చదివితే 350 పేజీలకు ఎన్ని రోజులు?',
            ),
            options: [
              bi('135 apples | 50 days', '135 ఆపిల్స్ | 50 రోజులు'),
              bi('125 apples | 40 days', '125 ఆపిల్స్ | 40 రోజులు'),
              bi('145 apples | 60 days', '145 ఆపిల్స్ | 60 రోజులు'),
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 's4',
      label: bi('W9: Estimation', 'W9: అంచనా'),
      emoji: '≈',
      block: {
        type: 'match',
        title: bi(
          'Division Through Estimation (WB W9, pp. 16–17)',
          'అంచనా ద్వారా భాగహారం (WB W9, పేజీలు 16–17)',
        ),
        instruction: bi(
          'Round off to the nearest tens and match each division to its best estimate.',
          'దగ్గర పదులకు సవరించి సరైన అంచనా జవాబుతో జతపరచండి.',
        ),
        pairs: [
          {id: 'est1', left: '98 ÷ 5', right: '≈ 20 (100 ÷ 5)'},
          {id: 'est2', left: '245 ÷ 9', right: '≈ 27–28 (250 ÷ 9)'},
          {id: 'est3', left: '367 ÷ 6', right: '≈ 60 (360 ÷ 6)'},
          {id: 'est4', left: '421 ÷ 7', right: '≈ 60 (420 ÷ 7)'},
          {id: 'est5', left: bi('475 mangoes ÷ 5 boxes', '475 మామిడి ÷ 5 పెట్టెలు'), right: '≈ 95–96'},
          {id: 'est6', left: bi('248 books ÷ 8 shelves', '248 పుస్తకాలు ÷ 8 అరలు'), right: '≈ 31 (250 ÷ 8)'},
          {id: 'est7', left: bi('96 chocolates ÷ 4 students', '96 చాక్లెట్లు ÷ 4 మంది'), right: '≈ 24–25 (100 ÷ 4)'},
        ],
      },
    },
    {
      id: 's5',
      label: bi('W10: Even & Odd Sort', 'W10: సరి & బేసి వర్గీకరణ'),
      emoji: '🎯',
      block: {
        type: 'sort',
        title: bi(
          'Classify Even & Odd Numbers (WB W10, pp. 18–19)',
          'సరి మరియు బేసి సంఖ్యలుగా వర్గీకరించండి (WB W10, పేజీలు 18–19)',
        ),
        instruction: bi(
          'Check the ones digit: 0,2,4,6,8 = Even; 1,3,5,7,9 = Odd. (Even between 50–100: 52,54,…,98; Odd between 100–150: 101,103,…,149.)',
          'ఒకట్ల అంకె చూడండి: 0,2,4,6,8 = సరి సంఖ్యలు; 1,3,5,7,9 = బేసి సంఖ్యలు.',
        ),
        buckets: [
          {id: 'even', label: bi('Even', 'సరి సంఖ్యలు'), hint: '0, 2, 4, 6, 8'},
          {id: 'odd', label: bi('Odd', 'బేసి సంఖ్యలు'), hint: '1, 3, 5, 7, 9'},
        ],
        items: [
          {id: 'e1', label: '604', bucketId: 'even'},
          {id: 'e2', label: '500', bucketId: 'even'},
          {id: 'e3', label: '610', bucketId: 'even'},
          {id: 'e4', label: '876', bucketId: 'even'},
          {id: 'e5', label: '374', bucketId: 'even'},
          {id: 'e6', label: '600', bucketId: 'even'},
          {id: 'e7', label: '700', bucketId: 'even'},
          {id: 'e8', label: '810', bucketId: 'even'},
          {id: 'e9', label: '674', bucketId: 'even'},
          {id: 'e10', label: '766', bucketId: 'even'},
          {id: 'e11', label: '100', bucketId: 'even'},
          {id: 'e12', label: '210', bucketId: 'even'},
          {id: 'e13', label: '160', bucketId: 'even'},
          {id: 'e14', label: '180', bucketId: 'even'},
          {id: 'o1', label: '305', bucketId: 'odd'},
          {id: 'o2', label: '209', bucketId: 'odd'},
          {id: 'o3', label: '711', bucketId: 'odd'},
          {id: 'o4', label: '389', bucketId: 'odd'},
          {id: 'o5', label: '465', bucketId: 'odd'},
          {id: 'o6', label: '897', bucketId: 'odd'},
          {id: 'o7', label: '385', bucketId: 'odd'},
          {id: 'o8', label: '985', bucketId: 'odd'},
          {id: 'o9', label: '201', bucketId: 'odd'},
          {id: 'o10', label: '899', bucketId: 'odd'},
          {id: 'o11', label: '199', bucketId: 'odd'},
          {id: 'o12', label: '185', bucketId: 'odd'},
          {id: 'o13', label: '171', bucketId: 'odd'},
        ],
      },
    },
    {
      id: 's6',
      label: bi('Self Assessment', 'స్వీయ మదింపు'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Unit 5 Self Assessment (WB pp. 20–23)',
          'అధ్యాయం 5 స్వీయ మదింపు (WB పేజీలు 20–23)',
        ),
        questions: [
          {
            id: 'sa1',
            prompt: bi(
              'Q1: The process of sharing equally is:',
              'Q1: సమానంగా పంచడానికి అవసరమయ్యే ప్రక్రియ:',
            ),
            options: [
              bi('Addition', 'కూడిక'),
              bi('Subtraction', 'తీసివేత'),
              bi('Multiplication', 'గుణకారం'),
              bi('Division', 'భాగహారం'),
            ],
            correctIndex: 3,
          },
          {
            id: 'sa2',
            prompt: bi(
              'Q2: 18 ÷ 9 = 2; then the remainder is:',
              'Q2: 18 ÷ 9 = 2; శేషం ఎంత?',
            ),
            options: ['0', '2', '9', '18'],
            correctIndex: 0,
          },
          {
            id: 'sa3',
            prompt: bi(
              'Q3: Which of the following are ALL divisors of 24 without remainder?',
              'Q3: 24 ను నిశ్శేషంగా భాగించే సంఖ్యలు ఏవి?',
            ),
            options: [
              '2, 3, 4, 6, 8, 12',
              '1, 2, 3, 4, 6, 8, 12, 24',
              '2, 3, 4, 6',
              '1, 2, 3, 4, 6, 8, 9, 12, 24',
            ],
            correctIndex: 1,
          },
          {
            id: 'sa4',
            prompt: bi(
              'Q4: Which of the following is NOT related to division?',
              'Q4: కింది వానిలో భాగహారానికి సంబంధించినది కానిది ఏది?',
            ),
            options: [
              bi('distributing equally', 'సమానంగా పంచడం'),
              bi('grouping equally', 'సమానంగా గ్రూపులు చేయడం'),
              bi('repeated subtraction', 'ఆవర్తన వ్యవకలనం'),
              bi('repeated addition', 'ఆవర్తన సంకలనం'),
            ],
            correctIndex: 3,
          },
          {
            id: 'sa5',
            prompt: bi(
              'Q5: Common divisor of all numbers | Number divided exactly by 2 | 28 ÷ 28 | 0 ÷ 3 | Symbol of division:',
              'Q5: అన్ని సంఖ్యలకు ఉమ్మడి భాజకం | 2 తో నిశ్శేషంగా భాగించబడేవి | 28 ÷ 28 | 0 ÷ 3 | భాగహార గుర్తు:',
            ),
            options: [
              bi('1 | Even | 1 | 0 | ÷', '1 | సరి సంఖ్య | 1 | 0 | ÷'),
              bi('0 | Odd | 0 | 3 | ×', '0 | బేసి సంఖ్య | 0 | 3 | ×'),
              bi('2 | Even | 28 | 0 | −', '2 | సరి సంఖ్య | 28 | 0 | −'),
            ],
            correctIndex: 0,
          },
          {
            id: 'sa6a',
            prompt: bi(
              'Q6a: Which are the EVEN numbers among 24, 36, 51, 72, 95?',
              'Q6అ: 24, 36, 51, 72, 95 లలో సరి సంఖ్యలు ఏవి?',
            ),
            options: ['24, 36, 72', '51, 95', '24, 51, 72'],
            correctIndex: 0,
          },
          {
            id: 'sa6b',
            prompt: bi(
              'Q6b: WB showed 17 ÷ 7 with Q = 11 and R = 3. Rectify it!',
              'Q6ఆ: 17 ÷ 7 ను Q = 11, R = 3 అని చేశారు. సరిచేయండి!',
            ),
            options: [
              bi('Wrong! Correct: Q = 2, R = 3', 'తప్పు! సరైనది: భాగఫలం = 2, శేషం = 3'),
              bi('Wrong! Correct: Q = 3, R = 4', 'తప్పు! సరైనది: భాగఫలం = 3, శేషం = 4'),
              bi('Yes, it is correct', 'అవును, అది సరైనదే'),
            ],
            correctIndex: 0,
          },
          {
            id: 'sa7',
            prompt: bi(
              'Q7: Two division forms of 12 × 3 = 36, and 54 ÷ 6:',
              'Q7: 12 × 3 = 36 కు రెండు భాగహార రూపాలు & 54 ÷ 6:',
            ),
            options: [
              bi('36÷12=3, 36÷3=12 | Q=9, R=0', '36÷12=3, 36÷3=12 | భాగఫలం=9, శేషం=0'),
              bi('36÷6=6, 12÷3=4 | Q=8, R=6', '36÷6=6, 12÷3=4 | భాగఫలం=8, శేషం=6'),
            ],
            correctIndex: 0,
          },
          {
            id: 'sa8',
            prompt: bi(
              'Q8: A vendor packed 240 chikkies equally in 8 boxes. How many in each box?',
              'Q8: ఒక వ్యాపారి 240 చిక్కీలను సమానంగా 8 బాక్సులలో సర్దినాడు. ఒక్కో బాక్సులో ఎన్ని చిక్కీలు?',
            ),
            options: ['20', '30', '40', '28'],
            correctIndex: 1,
            explanation: '240 ÷ 8 = 30.',
          },
          {
            id: 'sa9',
            prompt: bi(
              'Q9 Grid Answers: 72÷3, 40÷8, 70÷7, 100÷2, 150÷5, 90÷6, 72÷9:',
              'Q9 గడుల జవాబులు: 72÷3, 40÷8, 70÷7, 100÷2, 150÷5, 90÷6, 72÷9:',
            ),
            options: [
              '24, 5, 10, 50, 30, 15, 8',
              '21, 5, 7, 50, 35, 12, 9',
              '24, 8, 10, 25, 30, 15, 6',
            ],
            correctIndex: 0,
          },
          {
            id: 'sa10',
            prompt: bi(
              'W10 Q4–Q5: Next even after 78, 60, 62, 94 & next odd after 65, 89, 71, 83:',
              'W10 Q4–Q5: 78, 60, 62, 94 తర్వాతి సరి & 65, 89, 71, 83 తర్వాతి బేసి సంఖ్యలు:',
            ),
            options: [
              '80, 62, 64, 96 & 67, 91, 73, 85',
              '79, 61, 63, 95 & 66, 90, 72, 84',
            ],
            correctIndex: 0,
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
  title: bi('Fractions', 'భిన్నాలు'),
  subtitle: bi(
    'TB (pp. 42–67) & WB W1–W6 + Self Assessment (pp. 24–33)',
    'పాఠ్యపుస్తకం (42–67) & వర్క్‌బుక్ W1–W6 + స్వీయ మదింపు (24–33)',
  ),
  month: 'December',
  pages: 'TB pp. 42–67 · WB pp. 24–33',
  focusBadge: '1/2 · 1/4 · W1–W6 · SA',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('W1–W5: Half & Quarter', 'W1–W5: సగం & పావు'),
      emoji: '🔗',
      block: {
        type: 'match',
        title: bi(
          'Half & Quarter Relationships (WB W1–W5, pp. 24–30)',
          'సగ భాగం మరియు పావు భాగం మధ్య సంబంధం (WB W1–W5, పేజీలు 24–30)',
        ),
        instruction: bi(
          'Connect each fraction expression to its equal meaning or value.',
          'ప్రతి భిన్న రూపాన్ని దాని సరైన అర్థంతో జతపరచండి.',
        ),
        image: '/images/class3/maths/ma-u06-fractions.webp',
        pairs: [
          {id: 'f1', left: bi('1/2 (Half)', '1/2 (సగ భాగం)'), right: bi('1 of 2 equal parts', '2 సమాన భాగాల్లో 1')},
          {id: 'f2', left: bi('1/4 (Quarter)', '1/4 (పావు భాగం)'), right: bi('1 of 4 equal parts', '4 సమాన భాగాల్లో 1')},
          {id: 'f3', left: bi('2 halves', '2 సగాలు'), right: bi('1 Whole', '1 మొత్తం')},
          {id: 'f4', left: bi('2 quarters (2/4)', '2 పావు భాగాలు (2/4)'), right: bi('1 Half (1/2)', '1 సగ భాగం (1/2)')},
          {id: 'f5', left: bi('4 quarters (4/4)', '4 పావు భాగాలు (4/4)'), right: bi('1 Whole', '1 మొత్తం')},
          {id: 'f6', left: bi('Half of 12 students', '12 మంది విద్యార్థుల్లో సగం'), right: bi('6 girls', '6 బాలికలు')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('W2–W6: Equal Groups', 'W2–W6: సమాన సమూహాలు'),
      emoji: '🍪',
      block: {
        type: 'info-cards',
        title: bi(
          'Fractions in Daily Life (WB W2–W6, pp. 26–31)',
          'నిత్యజీవితంలో భిన్నాలు (WB W2–W6, పేజీలు 26–31)',
        ),
        subtitle: bi(
          'Sharing chocolates, apples, guava, watermelon, biscuits & laddoos equally.',
          'చాక్లెట్లు, ఆపిల్స్, జామకాయ, పుచ్చకాయ, బిస్కెట్లు & లడ్డూలను సమానంగా పంచుకోవడం.',
        ),
        cards: [
          {
            title: bi('1/2 Chocolate', '1/2 చాక్లెట్'),
            subtitle: bi('W2: Rani shares 1 bar equally with her brother → 1/2 each', 'W2: రాణి 1 చాక్లెట్ అన్నతో పంచుకుంది → ఒక్కొక్కరికి 1/2'),
            emoji: '🍫',
          },
          {
            title: bi('Half of 6 Apples = 3', '6 ఆపిల్స్‌లో సగం = 3'),
            subtitle: bi('W2: Colour 3 apples out of 6 in the basket', 'W2: బుట్టలోని 6 ఆపిల్స్‌లో 3 ఆపిల్స్‌కు రంగు వేయాలి'),
            emoji: '🍎',
          },
          {
            title: bi('Guava (1/4 Left)', 'జామకాయ (1/4 మిగులు)'),
            subtitle: bi('W3: 4 parts — Sri Krishna ate 1/4, Mani took 2/4 → 1/4 left', 'W3: 4 భాగాలు — శ్రీకృష్ణ 1/4, మణి 2/4 తిన్నారు → 1/4 మిగిలింది'),
            emoji: '🍐',
          },
          {
            title: bi('Watermelon (1/4 Left)', 'పుచ్చకాయ (1/4 మిగులు)'),
            subtitle: bi('W4: 4 parts — Meena took 3 parts → 1/4 left', 'W4: 4 భాగాలు — మీన 3 భాగాలు తీసుకుంది → 1/4 మిగిలింది'),
            emoji: '🍉',
          },
          {
            title: bi('1/4 of 8 Juice Bottles = 2', '8 జ్యూస్ బాటిళ్లలో 1/4 = 2'),
            subtitle: bi('W6: One quarter of 8 bottles are orange juice', 'W6: 8 బాటిళ్లలో పావు భాగం నారింజ జ్యూస్ = 2 బాటిళ్లు'),
            emoji: '🧃',
          },
          {
            title: bi('9 Biscuits ÷ 3 = 3', '9 బిస్కెట్లు ÷ 3 = 3'),
            subtitle: bi('W6: Shared equally among 3 classmates', 'W6: ముగ్గురు స్నేహితులకు ఒక్కొక్కరికి 3 బిస్కెట్లు'),
            emoji: '🍪',
          },
          {
            title: bi('8 Laddoos ÷ 2 = 4', '8 లడ్డూలు ÷ 2 = 4'),
            subtitle: bi('W6: Giri and Siri get 4 laddoos each', 'W6: గిరి మరియు సిరికి ఒక్కొక్కరికి 4 లడ్డూలు'),
            emoji: '🟠',
          },
          {
            title: bi('5 Pizzas ÷ 2 = 2½', '5 పిజ్జాలు ÷ 2 = 2½'),
            subtitle: bi('SA: Mohan and Geetha each get 2 full + 1 half pizza', 'SA: మోహన్ మరియు గీతకు ఒక్కొక్కరికి 2½ పిజ్జాలు'),
            emoji: '🍕',
          },
        ],
      },
    },
    {
      id: 's3',
      label: bi('Self Assessment', 'స్వీయ మదింపు'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Fractions Self Assessment (WB W1–W6 & pp. 32–33)',
          'భిన్నాలు స్వీయ మదింపు (WB W1–W6 & పేజీలు 32–33)',
        ),
        questions: [
          {
            id: 'q1',
            prompt: bi(
              'W1 Q6: Which folding does NOT show HALF of a rectangle?',
              'W1 Q6: దీర్ఘచతురస్రం యొక్క సగాన్ని చూపించని మడత ఏది?',
            ),
            options: [
              bi('Folded vertically', 'నిలువు మడత'),
              bi('Folded horizontally', 'అడ్డ మడత'),
              bi('Folded diagonally', 'మూల మడత'),
              bi('Folded vertically AND horizontally (quarters!)', 'నిలువు మరియు అడ్డ మడత (పావు భాగాలు!)'),
            ],
            correctIndex: 3,
          },
          {
            id: 'q2',
            prompt: bi(
              'W2 Q3: A bottle is filled halfway with water. How much space is left?',
              'W2 Q3: ఒక సీసాలో సగం నీరు ఉంది. సీసాలో మిగిలిన భాగం ఎంత?',
            ),
            options: [
              bi('Empty', 'ఖాళీ'),
              bi('Half', 'సగ భాగం'),
              bi('Full', 'మొత్తం భాగం'),
              bi('Quarter', 'పావు భాగం'),
            ],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: bi(
              'W2 Q4: A pizza is cut into 2 equal pieces. Rahul ate 1 piece. What fraction?',
              'W2 Q4: ఒక పిజ్జాను 2 సమాన భాగాలు చేశారు. రాహుల్ 1 భాగం తిన్నాడు. భిన్నరూపం ఏది?',
            ),
            options: ['1/4', '1/2', '2/2', '1'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: bi(
              'W4 Q1: Chocolate is divided into 4 equal pieces. Ravi ate 1 piece. What part?',
              'W4 Q1: చాక్లెట్ 4 సమాన ముక్కలుగా చేయబడింది. రవి 1 ముక్క తిన్నాడు. భిన్నం ఏది?',
            ),
            options: ['1/2', '1/4', '3/4'],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi(
              'W5 Q3: In a 4-part circle, 1 part is shaded = 1/4. If 2 parts are shaded, what fraction?',
              'W5 Q3: 4 భాగాల వృత్తంలో 1 భాగానికి రంగు వేస్తే 1/4. 2 భాగాలకు రంగు వేస్తే ఎంత?',
            ),
            options: [
              bi('2/4 (equal to 1/2)', '2/4 (సగం 1/2 కి సమానం)'),
              bi('1/4', '1/4'),
              bi('3/4', '3/4'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q6',
            prompt: bi(
              'SA Q3: 5 pizzas shared equally between Mohan and Geetha. Each gets:',
              'SA Q3: 5 పిజ్జాలను మోహన్, గీతకు సమానంగా పంచితే ఒక్కొక్కరికి ఎంత?',
            ),
            options: [bi('2 pizzas', '2 పిజ్జాలు'), bi('2½ pizzas', '2½ పిజ్జాలు'), bi('3 pizzas', '3 పిజ్జాలు')],
            correctIndex: 1,
          },
          {
            id: 'q7',
            prompt: bi(
              'SA Q5: Farmer divided land into 4 equal plots — sugarcane (1), cotton (2), empty (1). Fractions?',
              'SA Q5: రైతు భూమిని 4 సమాన భాగాలు చేశాడు — చెరకు (1), పత్తి (2), ఖాళీ (1). భిన్న రూపాలు?',
            ),
            options: [
              '1/4, 2/4 (1/2), 1/4',
              '1/2, 1/4, 1/4',
              '1/4, 1/4, 2/4',
            ],
            correctIndex: 0,
          },
          {
            id: 'q8',
            prompt: bi(
              'SA Q6: 1 of 4 parts is shaded (1/4). Is this more or less than half?',
              'SA Q6: 4 భాగాలలో 1 భాగానికి రంగు వేశారు (1/4). ఇది సగం కన్నా ఎక్కువా లేదా తక్కువా?',
            ),
            options: [
              bi('More than half', 'సగం కన్నా ఎక్కువ'),
              bi('Less than half', 'సగం కన్నా తక్కువ'),
              bi('Equal to half', 'సగానికి సమానం'),
            ],
            correctIndex: 1,
          },
          {
            id: 'q9',
            prompt: bi(
              'TB p. 66: How many pieces of 1/7 make 1 whole?',
              'TB పేజీ 66: 1/7 వంతు ఎన్ని ముక్కలు కలిస్తే 1 మొత్తం అవుతుంది?',
            ),
            options: ['5', '6', '7', '8'],
            correctIndex: 2,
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
  title: bi('Data Handling', 'దత్తాంశ నిర్వహణ'),
  subtitle: bi(
    'TB (pp. 68–85) & WB W1–W4 + Self Assessment (pp. 34–39)',
    'పాఠ్యపుస్తకం (68–85) & వర్క్‌బుక్ W1–W4 + స్వీయ మదింపు (34–39)',
  ),
  month: 'December',
  pages: 'TB pp. 68–85 · WB pp. 34–39',
  focusBadge: 'Tally · W1–W4 · SA',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('W1–W3: Toys & Garden', 'W1–W3: బొమ్మలు & తోట'),
      emoji: '🧸',
      block: {
        type: 'info-cards',
        title: bi(
          'Classification, Fruits & Tally Marks (WB W1–W3, pp. 34–36)',
          'వర్గీకరణ, పండ్లు & గణన చిహ్నాలు (WB W1–W3, పేజీలు 34–36)',
        ),
        subtitle: bi(
          'Draw a diagonal slash for every 5th mark (||||/).',
          'ప్రతి 5వ గీతను నాలుగు గీతలపై వాలుగా గీయండి (||||/).',
        ),
        image: '/images/class3/maths/ma-u07-toys.webp',
        cards: [
          {
            title: bi('Teddy Bears: 5', 'టెడ్డీ బేర్లు: 5'),
            subtitle: bi('W3 Tally: ||||/ (1 bundle of 5)', 'W3 గణన చిహ్నం: ||||/ (ఒక 5 కట్ట)'),
            emoji: '🧸',
          },
          {
            title: bi('Dolls: 4', 'బొమ్మలు (డాల్స్): 4'),
            subtitle: bi('W3 Tally: ||||', 'W3 గణన చిహ్నం: ||||'),
            emoji: '🪆',
          },
          {
            title: bi('Toy Trains: 2', 'రైలు బొమ్మలు: 2'),
            subtitle: bi('W3 Tally: ||', 'W3 గణన చిహ్నం: ||'),
            emoji: '🚂',
          },
          {
            title: bi('Helicopters: 3', 'హెలికాప్టర్లు: 3'),
            subtitle: bi('W3 Tally: |||', 'W3 గణన చిహ్నం: |||'),
            emoji: '🚁',
          },
          {
            title: bi('Suma’s Garden Flowers', 'సుమ తోటలోని పూలు'),
            subtitle: bi('W3: Hibiscus 4 · Lotus 1 · Lily 5 · Rose 3', 'W3: మందార 4 · కమలం 1 · లిల్లీ 5 · గులాబీ 3'),
            emoji: '🌺',
          },
          {
            title: bi('W2 Fruits & Balloons', 'W2 పండ్లు & బెలూన్లు'),
            subtitle: bi('Pineapple 2, Banana 4, Pom 5, Mango 3 · Balloons: 4G, 2R, 5B', 'అనాస 2, అరటి 4, దానిమ్మ 5, మామిడి 3 · బెలూన్లు: 4G, 2R, 5B'),
            emoji: '🎈',
          },
        ],
      },
    },
    {
      id: 's2',
      label: bi('W4: Breakfast Table', 'W4: అల్పాహారం పట్టిక'),
      emoji: '🍽️',
      block: {
        type: 'quiz',
        title: bi(
          'Favourite Breakfast Items (WB W4, p. 37)',
          'ఇష్టమైన అల్పాహార పదార్థాలు (WB W4, పేజీ 37)',
        ),
        instruction: bi(
          'Rafi: Idly, Dosa, Poori | Ramu: Idly, Dosa, Upma | Latha: Dosa, Poori | Mary: Idly, Dosa, Poori | Singh: ALL 4',
          'రఫీ: ఇడ్లీ, దోస, పూరీ | రాము: ఇడ్లీ, దోస, ఉప్మా | లత: దోస, పూరీ | మేరీ: ఇడ్లీ, దోస, పూరీ | సింగ్: అన్నీ 4',
        ),
        questions: [
          {
            id: 'bf1',
            prompt: bi('How many students like Idly?', 'ఎంతమంది విద్యార్థులకు ఇడ్లీ ఇష్టం?'),
            options: ['2', '3', '4 (||||)', '5'],
            correctIndex: 2,
          },
          {
            id: 'bf2',
            prompt: bi('How many students like Dosa?', 'ఎంతమంది విద్యార్థులకు దోస ఇష్టం?'),
            options: ['3', '4', '5 (||||/)'],
            correctIndex: 2,
          },
          {
            id: 'bf3',
            prompt: bi('How many students like Upma?', 'ఎంతమంది విద్యార్థులకు ఉప్మా ఇష్టం?'),
            options: [bi('2 (Ramu, Singh)', '2 (రాము, సింగ్)'), '3', '4'],
            correctIndex: 0,
          },
          {
            id: 'bf4',
            prompt: bi('How many students like Poori?', 'ఎంతమంది విద్యార్థులకు పూరీ ఇష్టం?'),
            options: ['2', '3', '4 (||||)', '5'],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 's3',
      label: bi('Self Assessment', 'స్వీయ మదింపు'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Kabaddi Tally & Assessment (WB pp. 38–39 & TB p. 70)',
          'కబడ్డీ గణన చిహ్నాలు & స్వీయ మదింపు (WB పేజీలు 38–39 & TB పేజీ 70)',
        ),
        instruction: bi(
          'Kabaddi points — Krishna: ||| (3) | Vijay: || (2) | Sai: ||| (3) | Kishore: |||| (4)',
          'కబడ్డీ పాయింట్లు — కృష్ణ: ||| (3) | విజయ్: || (2) | సాయి: ||| (3) | కిషోర్: |||| (4)',
        ),
        image: '/images/class3/maths/ma-u07-balloons.webp',
        questions: [
          {
            id: 'sa1',
            prompt: bi(
              'SA Q1: Which tally mark grouping correctly represents 9?',
              'SA Q1: గణన చిహ్నాలతో 9 ను సరిగ్గా సూచించేది ఏది?',
            ),
            options: [
              bi('1 crossed bundle of 5 + 4 lines (5+4)', 'ఒక 5 కట్ట + 4 గీతలు (5+4)'),
              bi('2 crossed bundles (5+5)', 'రెండు 5 కట్టలు (5+5)'),
              bi('4 lines + 4 lines (4+4)', '4 గీతలు + 4 గీతలు (4+4)'),
            ],
            correctIndex: 0,
          },
          {
            id: 'sa2',
            prompt: bi(
              'SA Q2: Write the numbers for: (a) ||||/  (b) ||||/ ||||/ ||||/  (c) ||||',
              'SA Q2: సంఖ్యలు రాయండి: (a) ||||/  (b) ||||/ ||||/ ||||/  (c) ||||',
            ),
            options: ['5, 15, 4', '4, 12, 3', '5, 10, 5'],
            correctIndex: 0,
          },
          {
            id: 'sa3',
            prompt: bi(
              'SA Q3a: In Kabaddi, who scored the HIGHEST points?',
              'SA Q3అ: కబడ్డీ ఆటలో ఎవరు అత్యధిక పాయింట్లు సాధించారు?',
            ),
            options: [
              bi('Krishna (3)', 'కృష్ణ (3)'),
              bi('Vijay (2)', 'విజయ్ (2)'),
              bi('Sai (3)', 'సాయి (3)'),
              bi('Kishore (4)', 'కిషోర్ (4)'),
            ],
            correctIndex: 3,
          },
          {
            id: 'sa4',
            prompt: bi(
              'SA Q3b: In Kabaddi, who scored the LEAST points?',
              'SA Q3ఆ: కబడ్డీ ఆటలో ఎవరు అతి తక్కువ పాయింట్లు సాధించారు?',
            ),
            options: [
              bi('Krishna (3)', 'కృష్ణ (3)'),
              bi('Vijay (2)', 'విజయ్ (2)'),
              bi('Sai (3)', 'సాయి (3)'),
              bi('Kishore (4)', 'కిషోర్ (4)'),
            ],
            correctIndex: 1,
          },
          {
            id: 'sa5',
            prompt: bi(
              'TB Ramana’s Toys (Car 3, Rocket 2, Teddy 6, Ball 5, Aeroplane 3) — total?',
              'TB రమణ బొమ్మలు (కారు 3, రాకెట్ 2, టెడ్డీ 6, బంతి 5, విమానం 3) — మొత్తం?',
            ),
            options: ['15', '17', '19', '20'],
            correctIndex: 2,
          },
          {
            id: 'sa6',
            prompt: bi(
              'TB Balloon Shooting (Father 3, Ramana 2, Sai 4, Kavya 1, Srikari 2) — who shot most?',
              'TB బెలూన్ షూటింగ్ (నాన్న 3, రమణ 2, సాయి 4, కావ్య 1, శ్రీకరి 2) — అత్యధికం ఎవరు?',
            ),
            options: [bi('Father (3)', 'నాన్న (3)'), bi('Sai (4)', 'సాయి (4)'), bi('Ramana (2)', 'రమణ (2)')],
            correctIndex: 1,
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
  title: bi('Geometry', 'జ్యామితి'),
  subtitle: bi(
    'TB (pp. 86–111) & WB W1–W11 + Self Assessment (pp. 40–53)',
    'పాఠ్యపుస్తకం (86–111) & వర్క్‌బుక్ W1–W11 + స్వీయ మదింపు (40–53)',
  ),
  month: 'Jan–Feb',
  pages: 'TB pp. 86–111 · WB pp. 40–53',
  focusBadge: 'Views · 3D/2D · W1–W11 · SA',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('W3–W5: 3D Shapes', 'W3–W5: 3D ఆకారాలు'),
      emoji: '🧊',
      block: {
        type: 'match',
        title: bi(
          'Match Objects to 3D Shapes & Properties (WB W3–W5, pp. 42–44)',
          'వస్తువులను వాటి 3D ఆకారాలు మరియు ధర్మాలతో జతపరచండి (WB W3–W5, పేజీలు 42–44)',
        ),
        instruction: bi(
          'Connect each everyday object to its exact faces, edges & vertices.',
          'ప్రతి వస్తువును దాని ముఖాలు, అంచులు & మూలలతో జతపరచండి.',
        ),
        image: '/images/class3/maths/ma-u08-3d-shadows.webp',
        pairs: [
          {
            id: 'g1',
            left: bi('Thread reel (Cylinder)', 'దారం రీల్ (స్థూపం)'),
            right: bi('3 faces, 2 edges, 0 vertices', '3 ముఖాలు, 2 అంచులు, 0 మూలలు'),
          },
          {
            id: 'g2',
            left: bi('Party cap / Ice cream (Cone)', 'పుట్టినరోజు టోపీ / ఐస్‌క్రీం (శంకువు)'),
            right: bi('2 faces, 1 edge, 1 vertex', '2 ముఖాలు, 1 అంచు, 1 మూల'),
          },
          {
            id: 'g3',
            left: bi('Dice (Cube)', 'పాచిక (ఘనం)'),
            right: bi('6 equal faces, 12 edges, 8 vertices', '6 సమాన ముఖాలు, 12 అంచులు, 8 మూలలు'),
          },
          {
            id: 'g4',
            left: bi('Cardboard box / Brick (Cuboid)', 'అట్టపెట్టె / ఇటుక (దీర్ఘఘనం)'),
            right: bi('6 flat faces, 12 edges, 8 vertices', '6 చదునైన ముఖాలు, 12 అంచులు, 8 మూలలు'),
          },
          {
            id: 'g5',
            left: bi('Football (Sphere)', 'ఫుట్‌బాల్ (గోళం)'),
            right: bi('1 curved face, 0 edges, 0 vertices', '1 వంపు ముఖం, 0 అంచులు, 0 మూలలు'),
          },
        ],
      },
    },
    {
      id: 's2',
      label: bi('W5–W7: Shadows & 2D', 'W5–W7: నీడలు & 2D'),
      emoji: '🔷',
      block: {
        type: 'sort',
        title: bi(
          '2D Shapes, Stamping & Shadows (WB W5–W7, pp. 44–46)',
          '2D ఆకారాలు, ముద్రలు & నీడలు (WB W5–W7, పేజీలు 44–46)',
        ),
        instruction: bi(
          'Sort objects and shadows into Rectangle, Square, Triangle or Circle.',
          'వస్తువులను మరియు నీడలను దీర్ఘచతురస్రం, చతురస్రం, త్రిభుజం లేదా వృత్తంలో వేయండి.',
        ),
        buckets: [
          {id: 'rect', label: bi('Rectangle', 'దీర్ఘచతురస్రం')},
          {id: 'sq', label: bi('Square', 'చతురస్రం')},
          {id: 'tri', label: bi('Triangle', 'త్రిభుజం')},
          {id: 'cir', label: bi('Circle', 'వృత్తం')},
        ],
        items: [
          {id: 't1', label: bi('Blackboard', 'బ్లాక్‌బోర్డ్'), bucketId: 'rect'},
          {id: 't2', label: bi('Brick shadow / Matchbox', 'ఇటుక నీడ / అగ్గిపెట్టె'), bucketId: 'rect'},
          {id: 't3', label: bi('Chessboard', 'చెస్ బోర్డు'), bucketId: 'sq'},
          {id: 't4', label: bi('Dice face', 'పాచిక ముఖం'), bucketId: 'sq'},
          {id: 't5', label: bi('Watermelon slice', 'పుచ్చకాయ ముక్క'), bucketId: 'tri'},
          {id: 't6', label: bi('Ring pyramid shadow / Joker cap', 'పిరమిడ్ నీడ / జోకర్ టోపీ'), bucketId: 'tri'},
          {id: 't7', label: bi('Football shadow / Bottle lid', 'ఫుట్‌బాల్ నీడ / సీసా మూత'), bucketId: 'cir'},
        ],
      },
    },
    {
      id: 's3',
      label: bi('W1–W11 & SA Quiz', 'W1–W11 & SA క్విజ్'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'True/False, Views & Self Assessment (WB pp. 40–53)',
          'సత్యము/అసత్యము, దృశ్యాలు & స్వీయ మదింపు (WB పేజీలు 40–53)',
        ),
        image: '/images/class3/maths/ma-u08-views.webp',
        questions: [
          {
            id: 'q1',
            prompt: bi('W7 True/False: A square has four sides.', 'W7: చతురస్రానికి నాలుగు భుజాలు కలవు.'),
            options: [bi('True', 'సత్యము'), bi('False', 'అసత్యము')],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: bi('W7 True/False: A rectangle has five sides.', 'W7: దీర్ఘచతురస్రానికి 5 అంచులు కలవు.'),
            options: [bi('True', 'సత్యము'), bi('False (it has 4!)', 'అసత్యము (4 ఉంటాయి!)')],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: bi('W7 True/False: A triangle always has 3 sides.', 'W7: త్రిభుజానికి ఎల్లప్పుడూ 3 అంచులు ఉంటాయి.'),
            options: [bi('True', 'సత్యము'), bi('False', 'అసత్యము')],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: bi(
              'W7 True/False: By tracing a mobile phone we get a triangle.',
              'W7: మొబైల్ అంచుల వెంబడి గీస్తే త్రిభుజం వస్తుంది.',
            ),
            options: [bi('True', 'సత్యము'), bi('False (we get a rectangle!)', 'అసత్యము (దీర్ఘచతురస్రం వస్తుంది!)')],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi(
              'W4: A cuboid box has how many edges, vertices (corners), and faces?',
              'W4: ఒక దీర్ఘఘనం పెట్టెకు ఎన్ని అంచులు, మూలలు & ముఖాలు ఉంటాయి?',
            ),
            options: [
              bi('12 edges, 8 vertices, 6 faces', '12 అంచులు, 8 మూలలు, 6 ముఖాలు'),
              bi('8 edges, 12 vertices, 6 faces', '8 అంచులు, 12 మూలలు, 6 ముఖాలు'),
              bi('6 edges, 8 vertices, 12 faces', '6 అంచులు, 8 మూలలు, 12 ముఖాలు'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q6',
            prompt: bi(
              'W1 & SA: Viewing a bus, house or car straight from the front is called:',
              'W1 & SA: బస్సు, ఇల్లు లేదా కారును నేరుగా ముందు నుండి చూసే దృశ్యం:',
            ),
            options: [
              bi('Top view (T)', 'పై దృశ్యం (T)'),
              bi('Side view (S)', 'పక్క దృశ్యం (S)'),
              bi('Front view (F)', 'ముందు దృశ్యం (F)'),
            ],
            correctIndex: 2,
          },
          {
            id: 'q7',
            prompt: bi(
              'SA Q6: Between a horizontal line on a chair and a vertical line on an almirah, which divides into TWO EQUAL HALVES?',
              'SA Q6: కుర్చీపై అడ్డ గీత, బీరువాపై నిలువు గీత — ఏది రెండు సమ భాగాలు చేస్తుంది?',
            ),
            options: [
              bi('Chair (horizontal)', 'కుర్చీ (అడ్డ గీత)'),
              bi('Almirah (vertical)', 'బీరువా (నిలువు గీత)'),
            ],
            correctIndex: 1,
          },
          {
            id: 'q8',
            prompt: bi(
              'TB p. 104: Which ancient AP stupa demonstrates symmetry?',
              'TB పేజీ 104: ఆంధ్రప్రదేశ్‌లోని ఏ ప్రాచీన స్థూపం సౌష్ఠవాన్ని చూపుతుంది?',
            ),
            options: [
              bi('Amaravati Stupa', 'అమరావతి స్థూపం'),
              bi('Charminar', 'చార్మినార్'),
              bi('Taj Mahal', 'తాజ్ మహల్'),
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 's4',
      label: bi('W10–W11: Symmetry', 'W10–W11: సౌష్ఠవం'),
      emoji: '🏛️',
      block: {
        type: 'info-cards',
        title: bi(
          'Symmetry & Mirror Halves (WB W10–W11, pp. 49–53)',
          'సౌష్ఠవం & ప్రతిబింబ సగాలు (WB W10–W11, పేజీలు 49–53)',
        ),
        subtitle: bi(
          'A line of symmetry divides a picture into two exact equal mirror halves.',
          'సౌష్ఠవ రేఖ ఒక చిత్రాన్ని రెండు సరిగ్గా సమాన ప్రతిబింబ సగాలుగా విభజిస్తుంది.',
        ),
        image: '/images/class3/maths/ma-u08-stupa.webp',
        cards: [
          {
            title: bi('Equal Halves ✓', 'సమ భాగాలు ✓'),
            subtitle: bi('Open book, glass (vertical), candy (vertical), shirt, shorts, almirah', 'తెరిచిన పుస్తకం, గ్లాసు, చాక్లెట్, చొక్కా, నిక్కర్, బీరువా'),
            emoji: '✅',
          },
          {
            title: bi('Not Equal Halves ✗', 'సమానం కానివి ✗'),
            subtitle: bi('Bottle top–bottom, chair horizontal line, lollipop horizontal line', 'సీసా అడ్డ గీత, కుర్చీ అడ్డ గీత, లాలీపాప్ అడ్డ గీత'),
            emoji: '❌',
          },
          {
            title: bi('Mirror Drawing (W10)', 'ప్రతిబింబ గీతాలు (W10)'),
            subtitle: bi('Butterfly, pencil, bat, fish, smiley face & palm tree', 'సీతాకోకచిలుక, పెన్సిల్, బ్యాట్, చేప, చిరునవ్వు & చెట్టు'),
            emoji: '🪞',
          },
          {
            title: bi('Amaravati Stupa', 'అమరావతి స్థూపం'),
            subtitle: bi('Classic symmetrical architecture in Andhra Pradesh', 'ఆంధ్రప్రదేశ్‌లోని ప్రసిద్ధ సౌష్ఠవ కట్టడం'),
            emoji: '🏛️',
          },
        ],
      },
    },
  ],
};

export const maUnit09: UnitLesson = {
  id: 'ma-c3-u09',
  subject: 'maths',
  number: 'Unit 9',
  title: bi('Measurements', 'కొలతలు'),
  subtitle: bi(
    'TB (pp. 112–151) & WB W1–W13 + Self Assessment (pp. 54–81)',
    'పాఠ్యపుస్తకం (112–151) & వర్క్‌బుక్ W1–W13 + స్వీయ మదింపు (54–81)',
  ),
  month: 'Feb–Mar',
  pages: 'TB pp. 112–151 · WB pp. 54–81',
  focusBadge: 'W1–W13 · SA · Clock & Cal',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('W1–W9: Sort Units', 'W1–W9: ప్రమాణాల వర్గీకరణ'),
      emoji: '📏',
      block: {
        type: 'sort',
        title: bi(
          'Choose Suitable Unit: g, kg, mL or L (WB W6, W8, W9)',
          'సరైన ప్రమాణాన్ని ఎంచుకోండి: గ్రా, కి.గ్రా, మి.లీ లేదా లీ (WB W6, W8, W9)',
        ),
        instruction: bi(
          'Sort everyday grocery and home items. (WB W9: Pot A = 12 L, Pot B = 24 L.)',
          'నిత్యజీవిత వస్తువులను గ్రాములు, కిలోగ్రాములు, మిల్లీలీటర్లు లేదా లీటర్లలో వేయండి.',
        ),
        image: '/images/class3/maths/ma-u09-pots.webp',
        buckets: [
          {id: 'g', label: bi('Grams (g)', 'గ్రాములు (గ్రా)')},
          {id: 'kg', label: bi('Kilograms (kg)', 'కిలోగ్రాములు (కి.గ్రా)')},
          {id: 'ml', label: bi('Millilitres (mL)', 'మిల్లీలీటర్లు (మి.లీ)')},
          {id: 'l', label: bi('Litres (L)', 'లీటర్లు (లీ)')},
        ],
        items: [
          {id: 'u1', label: bi('Biscuit, soap, comb', 'బిస్కెట్, సబ్బు, దువ్వెన'), bucketId: 'g'},
          {id: 'u2', label: bi('Dal (500g), Pepper (200g), Tea (100g), Elachi (20g)', 'పప్పు (500గ్రా), మిరియాలు (200గ్రా), టీ (100గ్రా), యాలకులు (20గ్రా)'), bucketId: 'g'},
          {id: 'u3', label: bi('Helmet, pillow, cricket bat', 'హెల్మెట్, దిండు, క్రికెట్ బ్యాట్'), bucketId: 'kg'},
          {id: 'u4', label: bi('Rice (10 kg), Sugar (2 kg)', 'ధాన్యం (10 కి.గ్రా), పంచదార (2 కి.గ్రా)'), bucketId: 'kg'},
          {id: 'u5', label: bi('Cough syrup, coconut oil (head), shampoo sachet', 'దగ్గు మందు, కొబ్బరి నూనె, షాంపూ ప్యాకెట్'), bucketId: 'ml'},
          {id: 'u6', label: bi('Mug (300 mL), Cup (60 mL), Glass (150 mL)', 'మగ్ (300 మి.లీ), కప్పు (60 మి.లీ), గ్లాసు (150 మి.లీ)'), bucketId: 'ml'},
          {id: 'u7', label: bi('Milk, cooking water, petrol for bike', 'పాలు, వంట నీరు, బైక్ పెట్రోల్'), bucketId: 'l'},
          {id: 'u8', label: bi('Brass pot (15 L), Bucket (18 L), Water can (20 L)', 'బిందె (15 లీ), బకెట్ (18 లీ), వాటర్ క్యాన్ (20 లీ)'), bucketId: 'l'},
        ],
      },
    },
    {
      id: 's-ruler',
      label: bi('W2: Ruler Pencils', 'W2: పెన్సిళ్ల పొడవు'),
      emoji: '✏️',
      block: {
        type: 'info-cards',
        title: bi(
          'Measuring Colour Pencils on a cm Ruler (WB W2, pp. 56–57)',
          'సెం.మీ స్కేల్‌పై రంగు పెన్సిళ్ల పొడవు (WB W2, పేజీలు 56–57)',
        ),
        subtitle: bi(
          'Each pencil started at 10 cm. Read the exact tip position on the ruler!',
          'ప్రతి పెన్సిల్ కొన్నప్పుడు 10 సెం.మీ ఉంది. స్కేల్‌పై చివరి బిందువును చూడండి!',
        ),
        image: '/images/class3/maths/ma-u09-pencils.webp',
        cards: [
          {title: bi('Red: 10 cm', 'ఎరుపు: 10 సెం.మీ'), subtitle: bi('Longest pencil (unused!)', 'అన్నిటికంటే పొడవైనది!'), emoji: '🔴'},
          {title: bi('Green: 3 cm', 'ఆకుపచ్చ: 3 సెం.మీ'), subtitle: bi('Shortest — Chinni used Green most (7 cm used)', 'చిన్ని ఎక్కువగా వాడిన పెన్సిల్ (7 సెం.మీ వాడింది)'), emoji: '🟢'},
          {title: bi('Orange: 6 cm', 'ఆరెంజ్: 6 సెం.మీ'), subtitle: bi('Equal in length to Blue (4 cm used)', 'నీలం రంగుతో సమాన పొడవు (4 సెం.మీ వాడింది)'), emoji: '🟠'},
          {title: bi('Brown: 4 cm', 'గోధుమ: 4 సెం.మీ'), subtitle: bi('6 cm used', '6 సెం.మీ వాడింది'), emoji: '🟤'},
          {title: bi('Blue: 6 cm', 'నీలం: 6 సెం.మీ'), subtitle: bi('Equal in length to Orange (4 cm used)', 'ఆరెంజ్ రంగుతో సమాన పొడవు (4 సెం.మీ వాడింది)'), emoji: '🔵'},
        ],
      },
    },
    {
      id: 's-plant',
      label: bi('W3: Plant Growth', 'W3: మొక్క పెరుగుదల'),
      emoji: '🌱',
      block: {
        type: 'quiz',
        title: bi(
          'Tomato Plant Growth Readings (WB W3, pp. 58–59)',
          'టమాటా మొక్క పెరుగుదల కొలతలు (WB W3, పేజీలు 58–59)',
        ),
        instruction: bi(
          'Scale: 1 week = 5 cm · 2 weeks = 15 cm · 2 months = 35 cm · 3 months = 45 cm.',
          'స్కేల్: 1 వారం = 5 సెం.మీ · 2 వారాలు = 15 సెం.మీ · 2 నెలలు = 35 సెం.మీ · 3 నెలలు = 45 సెం.మీ.',
        ),
        image: '/images/class3/maths/ma-u09-plant.webp',
        questions: [
          {id: 'pl1', prompt: bi('Height after 1 week:', '1 వారం తర్వాత ఎత్తు:'), options: ['5 cm', '10 cm', '15 cm'], correctIndex: 0},
          {id: 'pl2', prompt: bi('Height after 2 weeks:', '2 వారాల తర్వాత ఎత్తు:'), options: ['10 cm', '15 cm', '25 cm'], correctIndex: 1},
          {id: 'pl3', prompt: bi('Height after 2 months:', '2 నెలల తర్వాత ఎత్తు:'), options: ['25 cm', '30 cm', '35 cm'], correctIndex: 2},
          {id: 'pl4', prompt: bi('Height after 3 months:', '3 నెలల తర్వాత ఎత్తు:'), options: ['35 cm', '40 cm', '45 cm'], correctIndex: 2},
          {
            id: 'pl5',
            prompt: bi('How much did the plant grow from 1 week (5 cm) to 3 months (45 cm)?', '1 వారం (5 సెం.మీ) నుండి 3 నెలలకు (45 సెం.మీ) ఎంత పెరిగింది?'),
            options: ['35 cm', '40 cm', '50 cm'],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 's2',
      label: bi('W7 & W10: Stones & Days', 'W7 & W10: రాళ్లు & దినోత్సవాలు'),
      emoji: '🔗',
      block: {
        type: 'match',
        title: bi(
          'Weighing Stones & National Days (WB W7, W10)',
          'తూనిక రాళ్లు & జాతీయ దినోత్సవాలు (WB W7, W10)',
        ),
        instruction: bi(
          'Match each item to its exact stone combination (1, 2, 5 kg) or date.',
          'ప్రతి అంశాన్ని దాని సరైన తూనిక రాళ్ల జత లేదా తేదీతో జతపరచండి.',
        ),
        pairs: [
          {id: 'm1', left: bi('8 kg rice', '8 కి.గ్రా ధాన్యం'), right: '5 kg + 2 kg + 1 kg'},
          {id: 'm2', left: bi('7 kg toor dal', '7 కి.గ్రా కంది పప్పు'), right: '5 kg + 2 kg'},
          {id: 'm3', left: bi('3 kg tamarind', '3 కి.గ్రా చింతపండు'), right: '2 kg + 1 kg'},
          {id: 'm4', left: bi('Independence Day', 'స్వాతంత్ర్య దినోత్సవం'), right: bi('15th August', 'ఆగస్టు 15')},
          {id: 'm5', left: bi('Gandhiji’s Jayanti', 'గాంధీ జయంతి'), right: bi('2nd October', 'అక్టోబర్ 2')},
          {id: 'm6', left: bi('Republic Day', 'గణతంత్ర దినోత్సవం'), right: bi('26th January', 'జనవరి 26')},
          {id: 'm7', left: bi('National Science Day', 'సైన్స్ దినోత్సవం'), right: bi('28th February', 'ఫిబ్రవరి 28')},
        ],
      },
    },
    {
      id: 's3',
      label: bi('W10: Task Duration', 'W10: పనులకు పట్టే సమయం'),
      emoji: '⏳',
      block: {
        type: 'sort',
        title: bi(
          'Sort Tasks by Time Taken (WB W10–W11, pp. 72–75)',
          'పనులకు పట్టే సమయం ప్రకారం వేరుచేయండి (WB W10–W11, పేజీలు 72–75)',
        ),
        instruction: bi(
          'Place each task under Minutes, Hours, Months or Years.',
          'ప్రతి పనిని నిమిషాలు, గంటలు, నెలలు లేదా సంవత్సరాలలో ఉంచండి.',
        ),
        image: '/images/class3/maths/ma-u09-cal2020.webp',
        buckets: [
          {id: 'min', label: bi('Minutes', 'కొంత సమయం / నిమిషాలు')},
          {id: 'hr', label: bi('Hours', 'కొన్ని గంటలు')},
          {id: 'mo', label: bi('Months', 'కొన్ని నెలలు')},
          {id: 'yr', label: bi('Years', 'కొన్ని సంవత్సరాలు')},
        ],
        items: [
          {id: 'd1', label: bi('Having lunch', 'మధ్యాహ్న భోజనం చేయుట'), bucketId: 'min'},
          {id: 'd2', label: bi('Writing 7th table / Making tea', '7వ ఎక్కం రాయుట / టీ చేయుట'), bucketId: 'min'},
          {id: 'd3', label: bi('School assembly', 'స్కూల్ అసెంబ్లీ'), bucketId: 'min'},
          {id: 'd4', label: bi('Watching a movie', 'సినిమా చూడడం'), bucketId: 'hr'},
          {id: 'd5', label: bi('Washing clothes / Playing games', 'బట్టలు ఉతుకుట / ఆటలు ఆడుట'), bucketId: 'hr'},
          {id: 'd6', label: bi('To cultivate gram', 'పప్పుధాన్యం పండించడం'), bucketId: 'mo'},
          {id: 'd7', label: bi('Build a house', 'భవనం నిర్మించుట'), bucketId: 'yr'},
        ],
      },
    },
    {
      id: 's-bc',
      label: bi('W12: Birth Certificate', 'W12: జనన ధృవీకరణ పత్రం'),
      emoji: '📜',
      block: {
        type: 'info-cards',
        title: bi(
          'Reading Form-5 Birth Certificate (WB W12, pp. 76–77)',
          'ఫారం-5 జనన ధృవీకరణ పత్రం చదవడం (WB W12, పేజీలు 76–77)',
        ),
        subtitle: bi(
          'Government of Andhra Pradesh — Registration of Births & Deaths Act 1969.',
          'ఆంధ్రప్రదేశ్ ప్రభుత్వం — జనన మరణాల నమోదు చట్టం 1969.',
        ),
        image: '/images/class3/maths/ma-u09-birth-cert.webp',
        cards: [
          {
            title: bi('Personal Details', 'వ్యక్తిగత వివరాలు'),
            subtitle: bi('Name, Sex, Date of Birth (DD/MM/YYYY), Place of Birth', 'పేరు, లింగం, పుట్టిన తేదీ, పుట్టిన స్థలం'),
            emoji: '👶',
          },
          {
            title: bi('Parents & Address', 'తల్లిదండ్రులు & చిరునామా'),
            subtitle: bi('Mother’s name, Father’s name, Address at birth & Permanent address', 'తల్లి పేరు, తండ్రి పేరు, పుట్టినప్పటి & శాశ్వత చిరునామా'),
            emoji: '🏠',
          },
          {
            title: bi('Official Record', 'అధికారిక నమోదు'),
            subtitle: bi('Mandal, District, Registration No., Date & Signature', 'మండలం, జిల్లా, నమోదు సంఖ్య, తేదీ & అధికారి సంతకం'),
            emoji: '✅',
          },
        ],
      },
    },
    {
      id: 's4',
      label: bi('W13: Clock Practice', 'W13: గడియారం సాధన'),
      emoji: '🕰️',
      block: {
        type: 'clock-practice',
        title: bi(
          'Read & Match Analog Clocks (WB W13 & SA, pp. 78–81)',
          'గడియారంలో సమయం చదవండి & జతపరచండి (WB W13 & SA, పేజీలు 78–81)',
        ),
        instruction: bi(
          'Watch how the hour hand and minute hand move together! W13 Q4 clocks: 12:30, 4:00, 3:00, 2:30.',
          'గంటల ముల్లు మరియు నిమిషాల ముల్లు ఎలా కలిసి కదులుతాయో చూడండి!',
        ),
        image: '/images/class3/maths/ma-u09-clocks.webp',
        tasks: [
          {id: 'c1', hour: 12, minute: 0, second: 0, prompt: bi('W13 Q2: Both hands meet on 12 → 12:00', 'W13 Q2: రెండు ముళ్లూ 12 పై కలిసినప్పుడు → 12:00')},
          {id: 'c2', hour: 4, minute: 20, second: 0, prompt: bi('W13 Q1a: 20 minutes after 4 O’clock → 4:20', 'W13 Q1అ: 4 గంటల తర్వాత 20 నిమిషాలు → 4:20')},
          {id: 'c3', hour: 6, minute: 15, second: 0, prompt: bi('W13 Q1b: 15 minutes after 6 O’clock → 6:15', 'W13 Q1ఆ: 6 గంటల తర్వాత 15 నిమిషాలు → 6:15')},
          {id: 'c4', hour: 4, minute: 0, second: 0, prompt: bi('W13 Q4b Match: 4:00', 'W13 Q4b జత: 4:00')},
          {id: 'c5', hour: 3, minute: 0, second: 0, prompt: bi('W13 Q4c Match: 3:00', 'W13 Q4c జత: 3:00')},
          {id: 'c6', hour: 2, minute: 30, second: 0, prompt: bi('W13 Q4d Match: 2:30', 'W13 Q4d జత: 2:30')},
          {id: 'c7', hour: 12, minute: 30, second: 0, prompt: bi('W13 Q4a & Poster p. 84: 12:30 (hour hand between 12 & 1!)', 'W13 Q4a: 12:30 (గంటల ముల్లు 12 & 1 మధ్య!)')},
          {id: 'c8', hour: 7, minute: 20, second: 0, prompt: bi('SA p. 81: Clock shows 7:20 (NOT 7:04!)', 'SA పేజీ 81: గడియారం 7:20 చూపుతోంది (7:04 కాదు!)')},
        ],
      },
    },
    {
      id: 's5',
      label: bi('WB Drills & SA Quiz', 'WB సమస్యలు & SA క్విజ్'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Pencils, 100 m Race, Weights, Pot B, Aug 2020 & SA (WB pp. 54–81)',
          'పెన్సిళ్లు, 100 మీ పరుగు, బరువులు, కుండ B, ఆగస్టు 2020 & SA (WB పేజీలు 54–81)',
        ),
        image: '/images/class3/maths/ma-u09-race.webp',
        questions: [
          {
            id: 'q1',
            prompt: bi(
              'W2: Pencils started at 10 cm. Which colour is LONGEST & which was USED MOST?',
              'W2: ఏ రంగు పెన్సిల్ అన్నిటికన్నా పొడవైనది & చిన్ని ఏది ఎక్కువగా వాడింది?',
            ),
            options: [
              bi('Red (10 cm) longest, Green (3 cm) used most', 'ఎరుపు (10 సెం.మీ) పొడవు, ఆకుపచ్చ (3 సెం.మీ) ఎక్కువ వాడింది'),
              bi('Green longest, Red used most', 'ఆకుపచ్చ పొడవు, ఎరుపు ఎక్కువ వాడింది'),
              bi('Blue longest, Brown used most', 'నీలం పొడవు, గోధుమ ఎక్కువ వాడింది'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: bi(
              'W4 (100 m Race): Harika is 7 m from end; Abdul is 5 m back; Geetha 10 m back; Ravi 9 m back from Abdul. Distance from Ravi to Harika?',
              'W4 (100 మీ పరుగు): హారిక ముగింపు రేఖకు 7 మీ; అబ్దుల్ 5 మీ వెనుక; గీత 10 మీ వెనుక; రవి అబ్దుల్‌కు 9 మీ వెనుక. హారిక నుండి రవి దూరం ఎంత?',
            ),
            options: ['12 m', '14 m', '17 m', '21 m'],
            correctIndex: 1,
            explanation: '5 + 9 = 14 m.',
          },
          {
            id: 'q3',
            prompt: bi(
              'W5 Weights: Ajay 21, Ravi 19, Mary 20, Salman 22, Vinod 17 kg. Who is HEAVIEST & ascending order?',
              'W5 బరువులు: అజయ్ 21, రవి 19, మేరీ 20, సాల్మన్ 22, వినోద్ 17 కి.గ్రా. ఎవరు ఎక్కువ బరువు & ఆరోహణ క్రమం?',
            ),
            options: [
              bi('Salman (22 kg); Vinod < Ravi < Mary < Ajay < Salman', 'సాల్మన్ (22 కి.గ్రా); వినోద్ < రవి < మేరీ < అజయ్ < సాల్మన్'),
              bi('Ajay (21 kg); Ravi < Vinod < Mary < Ajay < Salman', 'అజయ్ (21 కి.గ్రా); రవి < వినోద్ < మేరీ < అజయ్ < సాల్మన్'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: bi(
              'W7 Approximate weights: Toothpaste, Marble, Rice sack, Watermelon:',
              'W7 సుమారు బరువులు: టూత్‌పేస్ట్, గోళీ, ధాన్యం బస్తా, పుచ్చకాయ:',
            ),
            options: [
              '100 g, 10 g, 50 kg, 5 kg',
              '10 g, 100 g, 5 kg, 50 kg',
              '1000 g, 10 g, 500 kg, 5 kg',
            ],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: bi(
              'W9: Pot A holds 12 L. Pot B holds TWICE as much as Pot A. Capacity of Pot B?',
              'W9: కుండ A లో 12 లీ పడతాయి. కుండ B దానికి రెట్టింపు పడుతుంది. కుండ B సామర్థ్యం ఎంత?',
            ),
            options: ['18 L', '24 L', '36 L'],
            correctIndex: 1,
          },
          {
            id: 'q6',
            prompt: bi(
              'W11 (Aug 2020): Aug 1 = Saturday; Aug 31 = Monday. What day is Sept 1?',
              'W11 (ఆగస్టు 2020): ఆగస్టు 1 శనివారం; ఆగస్టు 31 సోమవారం. సెప్టెంబర్ 1 ఏ వారం?',
            ),
            options: [
              bi('Sunday', 'ఆదివారం'),
              bi('Monday', 'సోమవారం'),
              bi('Tuesday', 'మంగళవారం'),
              bi('Wednesday', 'బుధవారం'),
            ],
            correctIndex: 2,
          },
          {
            id: 'q7',
            prompt: bi(
              'W11: In 12 months, how many have 31 days, 30 days, and neither?',
              'W11: సంవత్సరంలో ఎన్ని నెలలకు 31 రోజులు, 30 రోజులు, రెండూ కానిది ఏది?',
            ),
            options: [
              bi('7 have 31, 4 have 30, Feb has neither', '7 నెలలకు 31, 4 నెలలకు 30, ఫిబ్రవరికి రెండూ కాదు'),
              bi('6 have 31, 5 have 30, Feb has neither', '6 నెలలకు 31, 5 నెలలకు 30, ఫిబ్రవరి'),
              bi('8 have 31, 3 have 30, Feb has neither', '8 నెలలకు 31, 3 నెలలకు 30, ఫిబ్రవరి'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q8',
            prompt: bi(
              'SA: Which of these is NOT a unit of weight?',
              'SA: కింది వానిలో బరువు ప్రమాణం కానిది ఏది?',
            ),
            options: [bi('gram', 'గ్రాము'), bi('kilogram', 'కిలోగ్రాము'), bi('scale', 'స్కేలు')],
            correctIndex: 2,
          },
          {
            id: 'q9',
            prompt: bi(
              'SA: If 28-02-2020 is Friday, what day is 01-03-2020? (2020 is a leap year!)',
              'SA: 28-02-2020 శుక్రవారం అయితే, 01-03-2020 ఏ వారం? (2020 లీప్ సంవత్సరం!)',
            ),
            options: [
              bi('Saturday', 'శనివారం'),
              bi('Sunday (Feb 29 is Saturday!)', 'ఆదివారం (ఫిబ్రవరి 29 శనివారం!)'),
              bi('Monday', 'సోమవారం'),
            ],
            correctIndex: 1,
          },
          {
            id: 'q10',
            prompt: bi(
              'SA: When the hour hand moves from 11 to 12, how many rotations does the minute hand make?',
              'SA: గంటల ముల్లు 11 నుండి 12 కు కదిలేలోపు నిమిషాల ముల్లు ఎన్ని చుట్లు తిరుగుతుంది?',
            ),
            options: [
              bi('1 full rotation (60 min)', '1 పూర్తి చుట్టు (60 ని)'),
              bi('12 rotations', '12 చుట్లు'),
              bi('2 rotations', '2 చుట్లు'),
            ],
            correctIndex: 0,
          },
          {
            id: 'q11',
            prompt: bi(
              'TB: Dr. A.P.J. Abdul Kalam’s DOB is 15/10/1931. Month 10 is:',
              'TB: డా. ఎ.పి.జె. అబ్దుల్ కలాం పుట్టిన తేదీ 15/10/1931. 10వ నెల ఏది?',
            ),
            options: [
              bi('August', 'ఆగస్టు'),
              bi('September', 'సెప్టెంబర్'),
              bi('October', 'అక్టోబర్'),
              bi('November', 'నవంబర్'),
            ],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};
