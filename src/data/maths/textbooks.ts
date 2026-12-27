import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const maC3U05Tb: TextbookLesson = {
  id: 'ma-c3-u05',
  subject: 'maths',
  number: 'Unit 5',
  title: bi('Division', 'భాగహారం'),
  subtitle: bi(
    'AP SCERT Class 3 · Maths Magic (TB pp. 2–41)',
    'AP SCERT 3వ తరగతి · గణితంతో గమ్మత్తు (పాఠ్యపుస్తకం పేజీలు 2–41)',
  ),
  pages: 'TB pp. 2–41',
  focusBadge: 'Equal Sharing · Even/Odd',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('5.1 Bouquets & Terms', '5.1 పుష్పగుచ్ఛాలు & పదాలు'),
      emoji: '💐',
      card: {
        type: 'domain-map',
        title: bi(
          '5.1 Colourful Bouquets & Division Terms (TB pp. 2–5)',
          '5.1 రంగురంగుల పుష్పగుచ్ఛాలు మరియు భాగహార పదాలు (పేజీలు 2–5)',
        ),
        image: '/images/class3/maths/ma-u05-bouquets.webp',
        imageCaption: bi(
          '18 roses arranged in bouquets of 6 → 18 ÷ 6 = 3 (TB p. 2)',
          '18 గులాబీలను 6 చొప్పున కడితే 3 పుష్పగుచ్ఛాలు వస్తాయి → 18 ÷ 6 = 3 (పేజీ 2)',
        ),
        rows: [
          {
            domain: bi('Malli & Yadaiah Story', 'మల్లి మరియు యాదయ్య కథ'),
            activity: bi(
              '18 roses are tied with 6 roses in each bouquet → 18 ÷ 6 = 3 bouquets. Division is repeated subtraction: 18 − 6 = 12, 12 − 6 = 6, 6 − 6 = 0 (3 times). Symbol “÷” means divided by.',
              '18 గులాబీలను ఒక్కో పుష్పగుచ్ఛానికి 6 చొప్పున కడితే 3 పుష్పగుచ్ఛాలు అవుతాయి (18 ÷ 6 = 3). భాగహారం అనేది ఆవర్తన వ్యవకలనం: 18 − 6 = 12, 12 − 6 = 6, 6 − 6 = 0 (3 సార్లు). “÷” గుర్తు భాగహారాన్ని సూచిస్తుంది.',
            ),
          },
          {
            domain: bi('Dividend', 'విభాజ్యం'),
            activity: bi(
              'The number that is being divided. Example: in 24 ÷ 6 = 4, Dividend = 24.',
              'భాగించబడే సంఖ్యను విభాజ్యం అంటారు. ఉదా: 24 ÷ 6 = 4 లో విభాజ్యం = 24.',
            ),
          },
          {
            domain: bi('Divisor', 'విభాజకం'),
            activity: bi(
              'The number by which we divide. Example: in 24 ÷ 6 = 4, Divisor = 6.',
              'భాగించే సంఖ్యను విభాజకం అంటారు. ఉదా: 24 ÷ 6 = 4 లో విభాజకం = 6.',
            ),
          },
          {
            domain: bi('Quotient', 'భాగఫలం'),
            activity: bi(
              'The answer/result of division. Example: in 24 ÷ 6 = 4, Quotient = 4.',
              'భాగహారం చేసిన తర్వాత వచ్చే ఫలితాన్ని భాగఫలం అంటారు. ఉదా: 24 ÷ 6 = 4 లో భాగఫలం = 4.',
            ),
          },
          {
            domain: bi('Remainder', 'శేషం'),
            activity: bi(
              'What is left over after equal sharing. If Remainder = 0, the number divides completely/exactly. Always remember: Remainder < Divisor.',
              'సమానంగా పంచిన తర్వాత మిగిలేది శేషం. శేషం = 0 అయితే ఆ సంఖ్య నిశ్శేషంగా భాగించబడింది అంటారు. ఎల్లప్పుడూ శేషం < విభాజకం.',
            ),
          },
          {
            domain: bi('Equal Sharing Rule', 'సమానంగా పంచే నియమం'),
            activity: bi(
              'Division answers two questions: (1) How many in each group? (2) How many equal groups can we form?',
              'భాగహారం రెండు ప్రశ్నలకు జవాబు ఇస్తుంది: (1) ఒక్కో సమూహంలో ఎన్ని ఉంటాయి? (2) ఎన్ని సమాన సమూహాలు అవుతాయి?',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('5.2 Multiplication Link', '5.2 గుణకారంతో సంబంధం'),
      emoji: '✖️',
      card: {
        type: 'domain-map',
        title: bi(
          '5.2 Relation Between Multiplication & Division (TB pp. 6–11)',
          '5.2 గుణకారం మరియు భాగహారాల మధ్య సంబంధం (పేజీలు 6–11)',
        ),
        image: '/images/class3/maths/ma-u05-triangles.webp',
        imageCaption: bi(
          'Multiplication–Division fact triangles (WB p. 5)',
          'గుణకార–భాగహార వాక్యాల త్రిభుజాలు (వర్క్‌బుక్ పేజీ 5)',
        ),
        rows: [
          {
            domain: bi('2 Division Facts', '2 భాగహార వాక్యాలు'),
            activity: bi(
              'Every multiplication fact gives two division facts: 8 × 4 = 32 → 32 ÷ 4 = 8 and 32 ÷ 8 = 4. Similarly, 6 × 8 = 48 → 48 ÷ 6 = 8 and 48 ÷ 8 = 6.',
              'ప్రతి గుణకార వాక్యానికి రెండు భాగహార వాక్యాలు ఉంటాయి: 8 × 4 = 32 → 32 ÷ 4 = 8 మరియు 32 ÷ 8 = 4. అలాగే 6 × 8 = 48 → 48 ÷ 6 = 8 మరియు 48 ÷ 8 = 6.',
            ),
          },
          {
            domain: bi('Dividing by 1', '1 తో భాగించడం'),
            activity: bi(
              'Any number divided by 1 gives the SAME number: 20 ÷ 1 = 20, 35 ÷ 1 = 35, 99 ÷ 1 = 99. So 1 is a common divisor to all numbers.',
              'ఏ సంఖ్యనైనా 1 తో భాగిస్తే అదే సంఖ్య వస్తుంది: 20 ÷ 1 = 20, 35 ÷ 1 = 35, 99 ÷ 1 = 99. కాబట్టి అన్ని సంఖ్యలకు ఉమ్మడి భాజకం 1.',
            ),
          },
          {
            domain: bi('Dividing by Itself', 'అదే సంఖ్యతో భాగించడం'),
            activity: bi(
              'Any non-zero number divided by itself gives 1: 20 ÷ 20 = 1, 28 ÷ 28 = 1, 73 ÷ 73 = 1.',
              'సున్నా కాని ఏ సంఖ్యనైనా అదే సంఖ్యతో భాగిస్తే 1 వస్తుంది: 20 ÷ 20 = 1, 28 ÷ 28 = 1, 73 ÷ 73 = 1.',
            ),
          },
          {
            domain: bi('Dividing Zero (0)', 'సున్నాను (0) భాగించడం'),
            activity: bi(
              '0 divided by any non-zero number is always 0. Example: 0 ÷ 3 = 0, 0 ÷ 15 = 0. (If you have 0 sweets for 3 children, each gets 0 sweets!)',
              'సున్నాను సున్నా కాని ఏ సంఖ్యతో భాగిస్తే 0 వస్తుంది. ఉదా: 0 ÷ 3 = 0, 0 ÷ 15 = 0. (0 మిఠాయిలను 3 మంది పిల్లలకు పంచితే ఒక్కొక్కరికి 0 వస్తాయి!)',
            ),
          },
          {
            domain: bi('Checking Formula', 'సరిచూసే సూత్రం'),
            activity: bi(
              'Dividend = (Divisor × Quotient) + Remainder. Example: 54 ÷ 9 = 6 → check: 9 × 6 = 54.',
              'విభాజ్యం = (విభాజకం × భాగఫలం) + శేషం. ఉదా: 54 ÷ 9 = 6 → సరిచూసుకోండి: 9 × 6 = 54.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('5.3–5.4 Fruit Shop & Jumps', '5.3–5.4 పండ్ల దుకాణం & గెంతులు'),
      emoji: '🐸',
      card: {
        type: 'domain-map',
        title: bi(
          '5.3 Sudheer Fruit Shop & 5.4 Jumpy Animals (TB pp. 12–15)',
          '5.3 సుధీర్ పండ్ల దుకాణం & 5.4 గెంతులేసే జంతువులు (పేజీలు 12–15)',
        ),
        rows: [
          {
            domain: bi('Apples (p. 12)', 'ఆపిల్ పండ్లు (పేజీ 12)'),
            activity: bi(
              '35 apples arranged equally in 7 trays → 35 ÷ 7 = 5 apples in each tray.',
              '35 ఆపిల్ పండ్లను 7 ట్రేలలో సమానంగా ఉంచితే → 35 ÷ 7 = 5 ఆపిల్స్ ఒక్కో ట్రేలో.',
            ),
          },
          {
            domain: bi('Oranges & Mangoes', 'నారింజ & మామిడి పండ్లు'),
            activity: bi(
              '36 oranges ÷ 6 trays = 6 oranges/tray | 50 mangoes ÷ 5 trays = 10 mangoes/tray | 32 pineapples ÷ 4 trays = 8 pineapples/tray.',
              '36 నారింజ ÷ 6 ట్రేలు = 6 | 50 మామిడి ÷ 5 ట్రేలు = 10 | 32 అనాస ÷ 4 ట్రేలు = 8.',
            ),
          },
          {
            domain: bi('Jumpy Animals Step Sizes', 'జంతువుల గెంతుల దూరం'),
            activity: bi(
              'Frog jumps 2 steps · Squirrel jumps 3 steps · Rabbit jumps 5 steps · Horse jumps 15 steps · Kangaroo jumps 30 steps at a time.',
              'కప్ప 2 అడుగులు · ఉడుత 3 అడుగులు · కుందేలు 5 అడుగులు · గుర్రం 15 అడుగులు · కంగారూ 30 అడుగులు ఒకేసారి గెంతుతాయి.',
            ),
          },
          {
            domain: bi('Reaching 30 (p. 14)', '30వ అడుగుకు చేరడం (పేజీ 14)'),
            activity: bi(
              'Frog: 30 ÷ 2 = 15 jumps | Squirrel: 30 ÷ 3 = 10 jumps | Rabbit: 30 ÷ 5 = 6 jumps | Horse: 30 ÷ 15 = 2 jumps | Kangaroo: 30 ÷ 30 = 1 jump.',
              'కప్ప: 30 ÷ 2 = 15 గెంతులు | ఉడుత: 30 ÷ 3 = 10 | కుందేలు: 30 ÷ 5 = 6 | గుర్రం: 30 ÷ 15 = 2 | కంగారూ: 30 ÷ 30 = 1 గెంతు.',
            ),
          },
          {
            domain: bi('Meeting Points', 'కలిసే స్థానం'),
            activity: bi(
              'At step 15: Squirrel (5×3), Rabbit (3×5) and Horse (1×15) all meet! Frog & Squirrel first meet at step 6. Rabbit (5s) never lands on 18.',
              '15వ స్థానం వద్ద: ఉడుత (5×3), కుందేలు (3×5), గుర్రం (1×15) కలుస్తాయి! కప్ప & ఉడుత మొదట 6 వద్ద కలుస్తాయి. కుందేలు ఎప్పుడూ 18 మీద దిగదు.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('5.5 Big Number Division', '5.5 పెద్ద సంఖ్యల భాగహారం'),
      emoji: '🔢',
      card: {
        type: 'domain-map',
        title: bi(
          '5.5 Dividing 2-Digit & 3-Digit Numbers (TB pp. 16–25)',
          '5.5 రెండు & మూడు అంకెల సంఖ్యల భాగహారం (పేజీలు 16–25)',
        ),
        rows: [
          {
            domain: bi('76 ÷ 3 (Step-by-Step)', '76 ÷ 3 (దశలవారీగా)'),
            activity: bi(
              'Start from tens place: 7 ÷ 3 = 2 (remainder 1 ten = 10). Add 6 ones → 16. Now 16 ÷ 3 = 5 (remainder 1). Answer: Quotient = 25, Remainder = 1. Check: 3 × 25 + 1 = 76.',
              'పదుల స్థానం నుండి ప్రారంభించండి: 7 ÷ 3 = 2 (శేషం 1 పది = 10). 6 ఒకట్లు కలిపితే 16. 16 ÷ 3 = 5 (శేషం 1). భాగఫలం = 25, శేషం = 1. సరిచూసుకోండి: 3 × 25 + 1 = 76.',
            ),
          },
          {
            domain: bi('250 ÷ 2 (Student Methods)', '250 ÷ 2 (విద్యార్థుల పద్ధతులు)'),
            activity: bi(
              'Method 1 (Splitting): 200 ÷ 2 = 100, 50 ÷ 2 = 25 → 100 + 25 = 125. Method 2 (Long division): 2÷2=1, 5÷2=2 (R1), 10÷2=5 → Quotient = 125, Remainder = 0.',
              'పద్ధతి 1 (విభజన): 200 ÷ 2 = 100, 50 ÷ 2 = 25 → 100 + 25 = 125. పద్ధతి 2 (దీర్ఘ భాగహారం): 2÷2=1, 5÷2=2 (శేషం 1), 10÷2=5 → భాగఫలం = 125, శేషం = 0.',
            ),
          },
          {
            domain: bi('398 ÷ 4 (With Zero in Tens?)', '398 ÷ 4 (శేషంతో)'),
            activity: bi(
              '3 is smaller than 4, so take 39: 39 ÷ 4 = 9 (9×4=36, R=3). Bring down 8 → 38 ÷ 4 = 9 (9×4=36, R=2). Quotient = 99, Remainder = 2. Check: 4 × 99 + 2 = 398.',
              '3 అనేది 4 కంటే చిన్నది, కాబట్టి 39 తీసుకోండి: 39 ÷ 4 = 9 (36, శేషం 3). 8 దించితే 38 ÷ 4 = 9 (36, శేషం 2). భాగఫలం = 99, శేషం = 2. సరిచూసుకోండి: 4 × 99 + 2 = 398.',
            ),
          },
          {
            domain: bi('305 ÷ 10 (Divide by 10)', '305 ÷ 10 (10 తో భాగించడం)'),
            activity: bi(
              '30 ÷ 10 = 3 (R=0). Bring down 5; since 5 < 10, put 0 in quotient. Quotient = 30, Remainder = 5. Shortcut: tens/hundreds digits = Quotient, ones digit = Remainder!',
              '30 ÷ 10 = 3 (శేషం 0). 5 దించినప్పుడు 5 < 10 కాబట్టి భాగఫలంలో 0 ఉంచండి. భాగఫలం = 30, శేషం = 5. సులువు మార్గం: ఒకట్ల అంకె శేషం, మిగిలినవి భాగఫలం!',
            ),
          },
          {
            domain: bi('Watch Out for Mistakes!', 'సాధారణ తప్పును గుర్తించండి!'),
            activity: bi(
              'In 17 ÷ 7, a student got Q = 11, R = 3 by subtracting 7 twice separately. Correct: 7 × 2 = 14, 17 − 14 = 3 → Quotient = 2, Remainder = 3.',
              '17 ÷ 7 లో ఒక విద్యార్థి Q = 11, R = 3 రాశాడు (తప్పు!). సరైనది: 7 × 2 = 14, 17 − 14 = 3 → భాగఫలం = 2, శేషం = 3.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: bi('5.6 Patterns, Puzzles & Est.', '5.6 అమరికలు, పజిల్స్ & అంచనా'),
      emoji: '🧩',
      card: {
        type: 'domain-map',
        title: bi(
          '5.6 Patterns in Division, Puzzle Corner & Estimation (TB pp. 26–33)',
          '5.6 భాగహార అమరికలు, పజిల్ కార్నర్ మరియు అంచనా (పేజీలు 26–33)',
        ),
        rows: [
          {
            domain: bi('Money Sharing Patterns', 'డబ్బు పంచుకునే అమరికలు'),
            activity: bi(
              '₹33 ÷ 3 = ₹11 each (30÷3=10, 3÷3=1) | ₹966 ÷ 3 = ₹322 each (900÷3=300, 60÷3=20, 6÷3=2).',
              '₹33 ÷ 3 = ఒక్కొక్కరికి ₹11 (30÷3=10, 3÷3=1) | ₹966 ÷ 3 = ఒక్కొక్కరికి ₹322 (900÷3=300, 60÷3=20, 6÷3=2).',
            ),
          },
          {
            domain: bi('Zeros Pattern (p. 26)', 'సున్నాల అమరిక (పేజీ 26)'),
            activity: bi(
              '8 ÷ 4 = 2  |  80 ÷ 4 = 20  |  800 ÷ 4 = 200. Also 64, 32, 16, 8, 4 (each number is divided by 2!).',
              '8 ÷ 4 = 2  |  80 ÷ 4 = 20  |  800 ÷ 4 = 200. అలాగే 64, 32, 16, 8, 4 (ప్రతి సంఖ్యను 2 తో భాగిస్తున్నాం!).',
            ),
          },
          {
            domain: bi('Puzzle 1 (Multiply vs Divide)', 'పజిల్ 1 (గుణకారం బదులు భాగహారం)'),
            activity: bi(
              'A number was mistakenly multiplied by 2 instead of divided by 2, giving 240. Number = 240 ÷ 2 = 120. Correct answer = 120 ÷ 2 = 60.',
              'ఒక సంఖ్యను 2 తో భాగించడానికి బదులుగా 2 తో గుణించగా 240 వచ్చింది. ఆ సంఖ్య = 240 ÷ 2 = 120. సరైన జవాబు = 120 ÷ 2 = 60.',
            ),
          },
          {
            domain: bi('Puzzle 2 & 3 (p. 28)', 'పజిల్ 2 & 3 (పేజీ 28)'),
            activity: bi(
              'Between 30 & 40, divided by 5 leaves remainder 3 → 33 or 38! Between 50 & 60, divided by 7 leaves remainder 1 → 50 or 57! (7×7+1=50, 7×8+1=57)',
              '30–40 మధ్య 5 తో భాగిస్తే శేషం 3 వచ్చేవి → 33 లేదా 38! 50–60 మధ్య 7 తో భాగిస్తే శేషం 1 వచ్చేవి → 50 లేదా 57!',
            ),
          },
          {
            domain: bi('Division by Estimation', 'అంచనా ద్వారా భాగహారం'),
            activity: bi(
              'Round to the nearest ten/multiple first: ₹97 ÷ 5 ≈ 100 ÷ 5 = ₹20 | 73 marbles ÷ 4 ≈ 80 ÷ 4 = 20 | 187 laddoos ÷ 6 ≈ 180 ÷ 6 = 30 | 98 ÷ 5 ≈ 20 | 367 ÷ 6 ≈ 60 | 421 ÷ 7 ≈ 60.',
              'ముందు దగ్గర పదులకు సవరించండి: ₹97 ÷ 5 ≈ 100 ÷ 5 = ₹20 | 73 గోళీలు ÷ 4 ≈ 80 ÷ 4 = 20 | 187 లడ్డూలు ÷ 6 ≈ 180 ÷ 6 = 30 | 98 ÷ 5 ≈ 20 | 367 ÷ 6 ≈ 60 | 421 ÷ 7 ≈ 60.',
            ),
          },
          {
            domain: bi('Dice Board Game (1–50)', 'పాచికల ఆట (1–50)'),
            activity: bi(
              'Roll dice and move forward; solve the division written on the square to stay there!',
              'పాచిక వేసి ముందుకు వెళ్లండి; ఆ గడిలోని భాగహారం సరిగ్గా చెబితే అక్కడే ఉండవచ్చు!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb6',
      label: bi('Even & Odd Numbers', 'సరి & బేసి సంఖ్యలు'),
      emoji: '🎯',
      card: {
        type: 'domain-map',
        title: bi(
          'Even & Odd Numbers (TB pp. 34–37)',
          'సరి సంఖ్యలు మరియు బేసి సంఖ్యలు (పేజీలు 34–37)',
        ),
        rows: [
          {
            domain: bi('Even Numbers', 'సరి సంఖ్యలు'),
            activity: bi(
              'Numbers divided EXACTLY by 2 (remainder = 0). Ones place digit is 0, 2, 4, 6, or 8. Examples: 2, 4, 6, 8, 10, 24, 36, 72, 604.',
              '2 తో నిశ్శేషంగా భాగించబడే సంఖ్యలను (శేషం = 0) సరి సంఖ్యలు అంటారు. ఒకట్ల స్థానంలో 0, 2, 4, 6, లేదా 8 ఉంటాయి. ఉదా: 2, 4, 6, 8, 10, 24, 36, 72, 604.',
            ),
          },
          {
            domain: bi('Odd Numbers', 'బేసి సంఖ్యలు'),
            activity: bi(
              'Numbers that leave remainder 1 when divided by 2. Ones place digit is 1, 3, 5, 7, or 9. Examples: 1, 3, 5, 7, 9, 51, 95, 305, 899.',
              '2 తో భాగిస్తే శేషం 1 మిగిలే సంఖ్యలను బేసి సంఖ్యలు అంటారు. ఒకట్ల స్థానంలో 1, 3, 5, 7, లేదా 9 ఉంటాయి. ఉదా: 1, 3, 5, 7, 9, 51, 95, 305, 899.',
            ),
          },
          {
            domain: bi('1–30 Pairing Activity', '1–30 జతలు చేసే కృత్యం'),
            activity: bi(
              'If beads/pebbles can be paired with NONE left over → Even! If 1 bead is left alone → Odd! Even and odd numbers always alternate (E, O, E, O…).',
              'పూసలను జతలుగా పెట్టినప్పుడు ఏదీ మిగలకపోతే → సరి సంఖ్య! 1 పూస ఒంటరిగా మిగిలితే → బేసి సంఖ్య! సరి, బేసి సంఖ్యలు ఒకదాని తర్వాత ఒకటి వస్తాయి.',
            ),
          },
          {
            domain: bi('Next Even / Next Odd', 'తర్వాతి సరి / బేసి సంఖ్య'),
            activity: bi(
              'To get the next even number from an even number, add 2: 78 → 80, 60 → 62, 94 → 96. To get the next odd from an odd, add 2: 65 → 67, 89 → 91, 71 → 73, 83 → 85.',
              'సరి సంఖ్యకు 2 కలిపితే తర్వాతి సరి సంఖ్య వస్తుంది: 78 → 80, 60 → 62, 94 → 96. బేసి సంఖ్యకు 2 కలిపితే తర్వాతి బేసి సంఖ్య వస్తుంది: 65 → 67, 89 → 91, 71 → 73, 83 → 85.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb7',
      label: bi('Exercise & IYL', 'అభ్యాసం & IYL'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Exercise-1 & Improve Your Learning (TB pp. 38–41)',
          'అభ్యాసం-1 మరియు మీ అభ్యసనాన్ని మెరుగుపరచుకోండి (పేజీలు 38–41)',
        ),
        subtitle: bi(
          'Solve every question carefully and check your answers!',
          'ప్రతి ప్రశ్నను జాగ్రత్తగా సాధించి జవాబులు సరిచూసుకోండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'm5-c1',
            number: 1,
            prompt: bi(
              'Pattern: 64, 32, 16, ___. What should we do to find the next number?',
              'అమరిక: 64, 32, 16, ___. తర్వాతి సంఖ్యను కనుగొనడానికి ఏమి చేయాలి?',
            ),
            options: [
              {label: bi('A) Add 2 to 16', 'అ) 16 కి 2 కలపాలి')},
              {label: bi('B) Multiply 16 by 2', 'ఆ) 16 ను 2 తో గుణించాలి')},
              {label: bi('C) Divide 16 by 2', 'ఇ) 16 ను 2 తో భాగించాలి')},
              {label: bi('D) Divide 16 by 8', 'ఈ) 16 ను 8 తో భాగించాలి')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm5-c2',
            number: 2,
            prompt: bi(
              '___ ÷ 89 = 1. What is the missing number?',
              '___ ÷ 89 = 1. ఖాళీలో ఉండాల్సిన సంఖ్య ఏది?',
            ),
            options: [{label: 'A) 0'}, {label: 'B) 1'}, {label: 'C) 89'}, {label: 'D) 90'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm5-c3',
            number: 3,
            prompt: bi(
              'Which operation can check 54 ÷ 9 = ?',
              '54 ÷ 9 = ? ను సరిచూడటానికి ఏ ప్రక్రియ ఉపయోగించవచ్చు?',
            ),
            options: [
              {label: 'A) 54 + 9 = ?'},
              {label: 'B) 54 − ? = 9'},
              {label: 'C) 54 × 9 = ?'},
              {label: 'D) 9 × ? = 54'},
            ],
            correctIndex: 3,
          },
          {
            kind: 'mcq',
            id: 'm5-c4',
            number: 4,
            prompt: bi(
              'All divisors of 24 without remainder are:',
              '24 ను నిశ్శేషంగా భాగించే అన్ని సంఖ్యలు ఏవి?',
            ),
            options: [
              {label: 'A) 2, 3, 4, 6, 8, 12'},
              {label: 'B) 1, 2, 3, 4, 6, 8, 12, 24'},
              {label: 'C) 2, 3, 4, 6'},
              {label: 'D) 1, 2, 3, 4, 6, 8, 9, 12, 24'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'm5-c5',
            number: 5,
            prompt: bi(
              'Puzzle Corner (p. 28): A number was mistakenly multiplied by 2 instead of divided by 2, giving 240. Find the correct answer.',
              'పజిల్ కార్నర్ (పేజీ 28): ఒక సంఖ్యను 2 తో భాగించాల్సిందిగా పొరపాటున 2 తో గుణించగా 240 వచ్చింది. సరైన జవాబు ఎంత?',
            ),
            answer: bi(
              'Number = 240 ÷ 2 = 120. Correct division: 120 ÷ 2 = 60.',
              'ఆ సంఖ్య = 240 ÷ 2 = 120. సరైన భాగహారం: 120 ÷ 2 = 60.',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'm5-c6',
            number: 6,
            prompt: bi(
              'Exercise-1 Key Drills: (a) 250 ÷ 2, (b) 398 ÷ 4, (c) 305 ÷ 10, (d) 648 ÷ 9, (e) 365 ÷ 7.',
              'అభ్యాసం-1 ముఖ్య సమస్యలు: (అ) 250 ÷ 2, (ఆ) 398 ÷ 4, (ఇ) 305 ÷ 10, (ఈ) 648 ÷ 9, (ఉ) 365 ÷ 7.',
            ),
            answer: bi(
              '(a) Q=125, R=0 | (b) Q=99, R=2 | (c) Q=30, R=5 | (d) Q=72, R=0 | (e) Q=52 weeks, R=1 day.',
              '(అ) భాగఫలం=125, శేషం=0 | (ఆ) భాగఫలం=99, శేషం=2 | (ఇ) భాగఫలం=30, శేషం=5 | (ఈ) భాగఫలం=72, శేషం=0 | (ఉ) 52 వారాలు, 1 రోజు శేషం.',
            ),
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
  title: bi('Fractions', 'భిన్నాలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Maths Magic (TB pp. 42–67)',
    'AP SCERT 3వ తరగతి · గణితంతో గమ్మత్తు (పాఠ్యపుస్తకం పేజీలు 42–67)',
  ),
  pages: 'TB pp. 42–67',
  focusBadge: 'Half · Quarter · Equal Parts',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('6.1 Sharing & Half (1/2)', '6.1 పంచుకోవడం & సగం (1/2)'),
      emoji: '🍕',
      card: {
        type: 'domain-map',
        title: bi(
          'Sharing Laddoos, Dosa & Half (1/2) (TB pp. 42–51)',
          'లడ్డూలు పంచుకోవడం, దోస మరియు సగ భాగం (1/2) (పేజీలు 42–51)',
        ),
        image: '/images/class3/maths/ma-u06-fractions.webp',
        imageCaption: bi(
          'Sharing equally into halves (1/2) and quarters (1/4) (TB p. 42)',
          'సమానంగా సగాలు (1/2) మరియు పావు భాగాలుగా (1/4) పంచుకోవడం (పేజీ 42)',
        ),
        rows: [
          {
            domain: bi('Sharing Laddoos Story', 'లడ్డూలు పంచుకునే కథ'),
            activity: bi(
              'Equal sharing is fair sharing! A whole split into 2 unequal pieces does NOT give halves. Each piece must be equal in size.',
              'సమానంగా పంచుకోవడమే న్యాయమైన పంచుకోవడం! ఒక వస్తువును అసమానంగా 2 ముక్కలు చేస్తే అవి సగాలు కావు. ప్రతి భాగం సమాన పరిమాణంలో ఉండాలి.',
            ),
          },
          {
            domain: bi('Dosa Story (Arun & Latha)', 'దోస కథ (అరుణ్ & లత)'),
            activity: bi(
              'Arun and Latha fold 1 dosa right in the middle into 2 equal parts. Each child gets 1 out of 2 equal parts = 1/2 (Half).',
              'అరుణ్ మరియు లత 1 దోసను మధ్యలోకి మడిచి 2 సమాన భాగాలు చేశారు. ఒక్కొక్కరికి 2 లో 1 సమాన భాగం = 1/2 (సగం) వచ్చింది.',
            ),
          },
          {
            domain: bi('Two Halves = 1 Whole', 'రెండు సగాలు = 1 మొత్తం'),
            activity: bi(
              'Half + Half = 1 Whole (1/2 + 1/2 = 1). A bottle filled halfway leaves half empty.',
              'సగం + సగం = 1 మొత్తం (1/2 + 1/2 = 1). సగం నిండిన సీసాలో ఇంకా సగం ఖాళీగా ఉంటుంది.',
            ),
          },
          {
            domain: bi('Real Objects Half (Apple, Leaf, Water)', 'ఆపిల్, ఆకు, నీళ్లలో సగం'),
            activity: bi(
              'Always check whether the line divides the shape into 2 EQUAL parts (vertical, horizontal, or diagonal fold of a rectangle).',
              'గీత ఆ చిత్రాన్ని 2 సమాన భాగాలుగా విభజిస్తుందా అని చూడండి (దీర్ఘచతురస్రాన్ని నిలువుగా, అడ్డంగా, మూలమట్టంగా మడిస్తే సగం వస్తుంది).',
            ),
          },
          {
            domain: bi('Fun Math: Paper Folding', 'తమాషా లెక్కలు: కాగితం మడతలు'),
            activity: bi(
              'Fold a paper vertically and horizontally → you get 4 equal parts (quarters), NOT 2 halves!',
              'ఒక కాగితాన్ని నిలువుగా మరియు అడ్డంగా మడిస్తే 4 సమాన భాగాలు (పావు భాగాలు) వస్తాయి, 2 సగాలు కావు!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('6.2 Quarter (1/4) & Link', '6.2 పావు (1/4) & సంబంధం'),
      emoji: '🍉',
      card: {
        type: 'domain-map',
        title: bi(
          'Quarter (1/4) & Relation Between Half and Quarter (TB pp. 52–59)',
          'పావు భాగం (1/4) మరియు సగం–పావు మధ్య సంబంధం (పేజీలు 52–59)',
        ),
        rows: [
          {
            domain: bi('Dilpasand Story (Quarter)', 'దిల్‌పసంద్ కథ (పావు భాగం)'),
            activity: bi(
              '4 family members share 1 Dilpasand equally. Each person gets 1 out of 4 equal parts = 1/4 (one quarter).',
              'కుటుంబంలోని 4 మంది 1 దిల్‌పసంద్‌ను సమానంగా పంచుకున్నారు. ఒక్కొక్కరికి 4 సమాన భాగాలలో 1 భాగం = 1/4 (పావు భాగం) వచ్చింది.',
            ),
          },
          {
            domain: bi('2 Quarters = 1 Half', '2 పావు భాగాలు = 1 సగం'),
            activity: bi(
              '1/4 + 1/4 = 2/4 = 1/2. Two quarters together equal one half!',
              '1/4 + 1/4 = 2/4 = 1/2. రెండు పావు భాగాలు కలిస్తే ఒక సగం అవుతుంది!',
            ),
          },
          {
            domain: bi('4 Quarters = 1 Whole', '4 పావు భాగాలు = 1 మొత్తం'),
            activity: bi(
              '1/4 + 1/4 + 1/4 + 1/4 = 4/4 = 1 Whole. A circle with 1 of 4 parts shaded shows 1/4, which is LESS than half.',
              '1/4 + 1/4 + 1/4 + 1/4 = 4/4 = 1 మొత్తం. 4 భాగాలలో 1 భాగానికి రంగు వేస్తే అది 1/4 — ఇది సగం కంటే తక్కువ.',
            ),
          },
          {
            domain: bi('More Parts → Smaller Pieces', 'భాగాలు పెరిగితే → ముక్క చిన్నదవుతుంది'),
            activity: bi(
              'When you share 1 whole among MORE people, each person gets a SMALLER piece. So 1/4 < 1/2.',
              'ఒక మొత్తాన్ని ఎక్కువ మందికి పంచితే ఒక్కొక్కరికి వచ్చే ముక్క చిన్నదవుతుంది. కాబట్టి 1/4 < 1/2.',
            ),
          },
          {
            domain: bi('Guava & Watermelon Examples', 'జామకాయ & పుచ్చకాయ ఉదాహరణలు'),
            activity: bi(
              'Guava cut into 4 parts: Sri Krishna ate 1/4, Mani took 2/4 → 1/4 left! Watermelon cut into 4 parts: Meena took 3 parts → 1/4 left!',
              'జామకాయ 4 భాగాలు: శ్రీకృష్ణ 1/4 తిన్నాడు, మణి 2/4 తీసుకుంది → 1/4 మిగిలింది! పుచ్చకాయ 4 భాగాలు: మీన 3 భాగాలు తీసుకుంది → 1/4 మిగిలింది!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('6.3 Equal Parts in Groups', '6.3 సమూహాలలో సమాన భాగాలు'),
      emoji: '🍪',
      card: {
        type: 'domain-map',
        title: bi(
          'Finding 1/2 and 1/4 of a Group (TB pp. 60–65)',
          'సమూహాలలో 1/2 మరియు 1/4 భాగాలను కనుగొనడం (పేజీలు 60–65)',
        ),
        rows: [
          {
            domain: bi('Half of a Group (÷ 2)', 'సమూహంలో సగం (÷ 2)'),
            activity: bi(
              'To find 1/2 of a group, divide by 2! 1/2 of 6 dosas = 3 | 1/2 of 6 apples = 3 | 1/2 of 8 chocolates = 4 | 1/2 of 12 students = 6 girls.',
              'సమూహంలో సగం కనుగొనడానికి 2 తో భాగించండి! 6 దోసల్లో సగం = 3 | 6 ఆపిల్స్‌లో సగం = 3 | 8 చాక్లెట్లలో సగం = 4 | 12 మంది విద్యార్థుల్లో సగం = 6 బాలికలు.',
            ),
          },
          {
            domain: bi('Quarter of a Group (÷ 4)', 'సమూహంలో పావు భాగం (÷ 4)'),
            activity: bi(
              'To find 1/4 of a group, divide by 4! 1/4 of 8 chocolates = 2 | 1/4 of 8 juice bottles = 2 | 1/4 of 12 balls = 3 | 1/4 of 16 hens = 4.',
              'సమూహంలో పావు కనుగొనడానికి 4 తో భాగించండి! 8 చాక్లెట్లలో పావు = 2 | 8 జ్యూస్ బాటిళ్లలో పావు = 2 | 12 బంతుల్లో పావు = 3 | 16 కోళ్లలో పావు = 4.',
            ),
          },
          {
            domain: bi('Sharing Equally (Examples)', 'సమానంగా పంచడం (ఉదాహరణలు)'),
            activity: bi(
              '9 biscuits among 3 friends = 3 each (9 ÷ 3 = 3) | 8 laddoos between Giri & Siri = 4 each | 5 pizzas between Mohan & Geetha = 2½ each!',
              '9 బిస్కెట్లు 3 మంది స్నేహితులకు = ఒక్కొక్కరికి 3 | 8 లడ్డూలు గిరి & సిరికి = ఒక్కొక్కరికి 4 | 5 పిజ్జాలు మోహన్ & గీతకు = ఒక్కొక్కరికి 2½!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యసనం మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 66–67)',
          'మీ అభ్యసనాన్ని మెరుగుపరచుకోండి (పేజీలు 66–67)',
        ),
        subtitle: bi(
          'Check your understanding of halves, quarters and equal groups!',
          'సగం, పావు మరియు సమాన సమూహాలపై మీ అవగాహనను పరిశీలించండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'm6-c1',
            number: 1,
            prompt: bi(
              'A circle has 8 equal parts and 1 is shaded. How many MORE parts must be shaded to make half?',
              'ఒక వృత్తంలో 8 సమాన భాగాలు ఉన్నాయి, అందులో 1 భాగానికి రంగు వేశారు. సగం కావాలంటే ఇంకా ఎన్ని భాగాలకు రంగు వేయాలి?',
            ),
            options: [{label: 'A) 1'}, {label: 'B) 2'}, {label: 'C) 3'}, {label: 'D) 4'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm6-c2',
            number: 2,
            prompt: bi(
              'A pizza is cut into 4 equal slices. Anu eats 2 slices. What part did she eat?',
              'ఒక పిజ్జాను 4 సమాన ముక్కలుగా కోశారు. అను 2 ముక్కలు తింది. ఆమె ఎంత భాగం తింది?',
            ),
            options: [{label: 'A) 1/4'}, {label: 'B) 1/2'}, {label: 'C) 2/1'}, {label: 'D) 4/1'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm6-c3',
            number: 3,
            prompt: bi(
              'A farmer divides land into 4 equal plots: sugarcane (1), cotton (2), empty (1). Which fraction is cotton?',
              'ఒక రైతు భూమిని 4 సమాన భాగాలు చేసి: చెరకు (1), పత్తి (2), ఖాళీ (1) ఉంచాడు. పత్తి వేసిన భాగం భిన్నం ఎంత?',
            ),
            options: [
              {label: 'A) 1/4'},
              {label: bi('B) 2/4 (or 1/2)', 'ఆ) 2/4 (లేదా 1/2)')},
              {label: 'C) 3/4'},
              {label: 'D) 4/4'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'm6-c4',
            number: 4,
            prompt: bi(
              'Fill in the blanks: Half of 4 = ? | Half of 10 = ? | Half of 100 = ? | _____ pieces of 1/7 make 1 whole.',
              'ఖాళీలు పూరించండి: 4 లో సగం = ? | 10 లో సగం = ? | 100 లో సగం = ? | 1/7 వంతు _____ ముక్కలు కలిస్తే 1 మొత్తం.',
            ),
            answer: bi(
              'Half of 4 = 2 | Half of 10 = 5 | Half of 100 = 50 | 7 pieces of 1/7 make 1 whole.',
              '4 లో సగం = 2 | 10 లో సగం = 5 | 100 లో సగం = 50 | 1/7 వంతు 7 ముక్కలు కలిస్తే 1 మొత్తం అవుతుంది.',
            ),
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
  title: bi('Data Handling', 'దత్తాంశ నిర్వహణ'),
  subtitle: bi(
    'AP SCERT Class 3 · Maths Magic (TB pp. 68–85)',
    'AP SCERT 3వ తరగతి · గణితంతో గమ్మత్తు (పాఠ్యపుస్తకం పేజీలు 68–85)',
  ),
  pages: 'TB pp. 68–85',
  focusBadge: 'Tally Marks · Tables',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('7.1 Toy Stall & Data', '7.1 బొమ్మల దుకాణం & దత్తాంశం'),
      emoji: '📊',
      card: {
        type: 'domain-map',
        title: bi(
          'Village Fair — Ramana’s Toy Stall & Classification (TB pp. 68–71)',
          'గ్రామ జాతర — రమణ బొమ్మల దుకాణం & దత్తాంశ వర్గీకరణ (పేజీలు 68–71)',
        ),
        image: '/images/class3/maths/ma-u07-toys.webp',
        imageCaption: bi(
          'Ramana’s Toy Stall at the village fair (TB p. 70)',
          'గ్రామ జాతరలో రమణ బొమ్మల దుకాణం (పేజీ 70)',
        ),
        rows: [
          {
            domain: bi('What is Data?', 'దత్తాంశం అంటే ఏమిటి?'),
            activity: bi(
              'A collection of facts, numbers or counts arranged neatly in a table or list is called Data. Organising data helps us answer questions quickly!',
              'సంఖ్యలు లేదా వివరాలను పట్టికలో చక్కగా నమోదు చేయడాన్ని దత్తాంశం అంటారు. దత్తాంశాన్ని వర్గీకరిస్తే ప్రశ్నలకు సులభంగా జవాబులు చెప్పవచ్చు!',
            ),
          },
          {
            domain: bi('Ramana’s Toys (p. 70)', 'రమణ బొమ్మలు (పేజీ 70)'),
            activity: bi(
              'Car: 3 | Rocket: 2 | Teddy bear: 6 | Ball: 5 | Aeroplane: 3. Total = 19 toys. Most: Teddy bear (6). Least: Rocket (2).',
              'కారు: 3 | రాకెట్: 2 | టెడ్డీ బేర్: 6 | బంతి: 5 | విమానం: 3. మొత్తం = 19 బొమ్మలు. ఎక్కువ: టెడ్డీ బేర్ (6). తక్కువ: రాకెట్ (2).',
            ),
          },
          {
            domain: bi('Chariot Shapes & Flowers', 'రథం ఆకారాలు & పూలు'),
            activity: bi(
              'In WB W1, we classify geometric shapes (triangles, squares, circles, rectangles) inside a chariot and count roses, hibiscus, lotuses & lilies.',
              'వర్క్‌బుక్ W1 లో రథంలోని ఆకారాలను (త్రిభుజం, చతురస్రం, వృత్తం, దీర్ఘచతురస్రం) మరియు గులాబీ, మందార, కమలం, లిల్లీ పూలను లెక్కించి రాస్తాము.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('7.2 Tally Marks Rules', '7.2 గణన చిహ్నాల నియమాలు'),
      emoji: '𝍩',
      card: {
        type: 'domain-map',
        title: bi(
          'Grandfather’s Tally Marks (TB pp. 72–75)',
          'తాతయ్య గణన చిహ్నాలు (Tally Marks) (పేజీలు 72–75)',
        ),
        rows: [
          {
            domain: bi('How to Draw Tally Marks', 'గణన చిహ్నాలు గీసే విధానం'),
            activity: bi(
              'Draw one vertical line (|) for each item: 1 = |, 2 = ||, 3 = |||, 4 = ||||. For the 5th item, draw a diagonal slash across the 4 lines to make a bundle of 5 (||||/).',
              'ప్రతి వస్తువుకు ఒక నిలువు గీత (|) గీయండి: 1 = |, 2 = ||, 3 = |||, 4 = ||||. 5వ వస్తువు కోసం ఆ 4 గీతలపై వాలుగా గీత గీసి 5 కట్ట (||||/) చేయండి.',
            ),
          },
          {
            domain: bi('Reading Larger Tallies', 'పెద్ద గణన చిహ్నాలు చదవడం'),
            activity: bi(
              'Count bundles of 5 first, then add single lines! Example: 9 = 1 bundle of 5 + 4 lines (5 + 4 = 9). 15 = 3 bundles of 5 (5 + 5 + 5 = 15).',
              'ముందు 5 కట్టలను లెక్కించి, తర్వాత విడి గీతలను కలపండి! ఉదా: 9 = ఒక 5 కట్ట + 4 గీతలు (5 + 4 = 9). 15 = మూడు 5 కట్టలు.',
            ),
          },
          {
            domain: bi('Srikari’s Animals (p. 72)', 'శ్రీకరి జంతువులు (పేజీ 72)'),
            activity: bi(
              'Cows: 2 (||) | Sheep: 4 (||||) | Goats: 3 (|||) | Buffaloes: 5 (||||/).',
              'ఆవులు: 2 (||) | గొర్రెలు: 4 (||||) | మేకలు: 3 (|||) | గేదెలు: 5 (||||/).',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('7.3 Balloon & Daily Tables', '7.3 బెలూన్ & నిత్యజీవిత పట్టికలు'),
      emoji: '🎈',
      card: {
        type: 'domain-map',
        title: bi(
          'Balloon Shooting Game & Everyday Data Tables (TB pp. 76–83)',
          'బెలూన్ షూటింగ్ ఆట & నిత్యజీవిత పట్టికలు (పేజీలు 76–83)',
        ),
        image: '/images/class3/maths/ma-u07-balloons.webp',
        imageCaption: bi(
          'Balloon shooting tally chart (TB p. 76)',
          'బెలూన్ షూటింగ్ గణన చిహ్నాల పట్టిక (పేజీ 76)',
        ),
        rows: [
          {
            domain: bi('Father (TB p. 76)', 'నాన్న (పేజీ 76)'),
            activity: bi('3 successful shots (|||)', '3 బూరలు కొట్టారు (|||)'),
          },
          {
            domain: bi('Ramana & Srikari', 'రమణ & శ్రీకరి'),
            activity: bi(
              'Both scored 2 successful shots (||) each!',
              'ఇద్దరూ సమానంగా 2 బూరలు (||) కొట్టారు!',
            ),
          },
          {
            domain: bi('Sai (Highest!)', 'సాయి (అత్యధికం!)'),
            activity: bi('4 successful shots (||||)', '4 బూరలు కొట్టాడు (||||)'),
          },
          {
            domain: bi('Kavya (Lowest)', 'కావ్య (అతి తక్కువ)'),
            activity: bi('1 successful shot (|)', '1 బూర కొట్టింది (|)'),
          },
          {
            domain: bi('Breakfast Survey (WB W4)', 'అల్పాహారం పట్టిక (వర్క్‌బుక్ W4)'),
            activity: bi(
              'Rafi, Ramu, Latha, Mary & Singh: Idly = 4 (||||) | Dosa = 5 (||||/) | Upma = 2 (||) | Poori = 4 (||||).',
              'రఫీ, రాము, లత, మేరీ & సింగ్: ఇడ్లీ = 4 (||||) | దోస = 5 (||||/) | ఉప్మా = 2 (||) | పూరీ = 4 (||||).',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యసనం మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 84–85)',
          'మీ అభ్యసనాన్ని మెరుగుపరచుకోండి (పేజీలు 84–85)',
        ),
        subtitle: bi(
          'Read tables and tally marks carefully!',
          'పట్టికలు మరియు గణన చిహ్నాలను జాగ్రత్తగా చదవండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'm7-c1',
            number: 1,
            prompt: bi(
              'Car parking Lane 1 shows 4 cars. Which tally mark represents 4?',
              'కార్ పార్కింగ్ లైన్ 1 లో 4 కార్లు ఉన్నాయి. 4 ను సూచించే గణన చిహ్నం ఏది?',
            ),
            options: [
              {label: 'A) |||'},
              {label: 'B) ||||'},
              {label: 'C) ||||/'},
              {label: 'D) ||||/ |||'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm7-c2',
            number: 2,
            prompt: bi(
              'From p. 84 table (Ice Cream 2, Chocolates 3, Cupcakes 5), which tally shows Chocolates?',
              'పేజీ 84 పట్టికలో (ఐస్‌క్రీం 2, చాక్లెట్లు 3, కప్‌కేక్‌లు 5) చాక్లెట్లను సూచించే గణన చిహ్నం ఏది?',
            ),
            options: [
              {label: 'A) ||||/ ||||'},
              {label: 'B) ||||/'},
              {label: 'C) |||'},
              {label: 'D) ||'},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm7-c3',
            number: 3,
            prompt: bi(
              'How do we represent 9 using tally marks?',
              'గణన చిహ్నాలతో 9 ను ఎలా సూచిస్తాము?',
            ),
            options: [
              {label: bi('A) 1 bundle of 5 + 4 lines', 'అ) ఒక 5 కట్ట + 4 గీతలు')},
              {label: bi('B) 2 bundles of 5', 'ఆ) రెండు 5 కట్టలు')},
              {label: bi('C) 4 lines + 4 lines', 'ఇ) 4 గీతలు + 4 గీతలు')},
            ],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'm7-c4',
            number: 4,
            prompt: bi(
              'Kabaddi Points (WB p. 39): Krishna ||| (3), Vijay || (2), Sai ||| (3), Kishore |||| (4). Who scored highest and least?',
              'కబడ్డీ పాయింట్లు (పేజీ 39): కృష్ణ ||| (3), విజయ్ || (2), సాయి ||| (3), కిషోర్ |||| (4). ఎవరు అత్యధికం, ఎవరు అతి తక్కువ?',
            ),
            answer: bi(
              'Highest: Kishore (4 points). Least: Vijay (2 points). Total = 12 points.',
              'అత్యధికం: కిషోర్ (4 పాయింట్లు). అతి తక్కువ: విజయ్ (2 పాయింట్లు). మొత్తం = 12 పాయింట్లు.',
            ),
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
  title: bi('Geometry', 'జ్యామితి'),
  subtitle: bi(
    'AP SCERT Class 3 · Maths Magic (TB pp. 86–111)',
    'AP SCERT 3వ తరగతి · గణితంతో గమ్మత్తు (పాఠ్యపుస్తకం పేజీలు 86–111)',
  ),
  pages: 'TB pp. 86–111',
  focusBadge: 'Views · 3D/2D · Symmetry',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('8.1 Top, Front & Side', '8.1 పై, ముందు & పక్క భాగాలు'),
      emoji: '👀',
      card: {
        type: 'domain-map',
        title: bi(
          '8.1 Viewing Objects from Different Sides (TB pp. 86–89)',
          '8.1 వస్తువులను వివిధ దిశల నుండి చూడటం (పేజీలు 86–89)',
        ),
        image: '/images/class3/maths/ma-u08-views.webp',
        imageCaption: bi(
          'Top (T), Side (S) and Front (F) views (WB p. 40)',
          'పై నుండి (T), పక్క నుండి (S), ముందు నుండి (F) దృశ్యాలు (పేజీ 40)',
        ),
        rows: [
          {
            domain: bi('Front View (F)', 'ముందు దృశ్యం (F)'),
            activity: bi(
              'What you see looking straight at the front (e.g., Raju sees the front of the school bag; car headlights & windshield; bus front mirror).',
              'వస్తువును నేరుగా ముందు నుండి చూస్తే కనిపించేది (ఉదా: రాజు స్కూల్ బ్యాగ్ ముందు భాగం; కారు హెడ్‌లైట్లు; బస్సు ముందు భాగం).',
            ),
          },
          {
            domain: bi('Side View (S)', 'పక్క దృశ్యం (S)'),
            activity: bi(
              'What you see looking from the left or right side (e.g., Vani sees the side of the bag; wheels & doors of a bus or car).',
              'వస్తువును పక్క నుండి చూస్తే కనిపించేది (ఉదా: వాణి బ్యాగ్ పక్క భాగం; బస్సు లేదా కారు చక్రాలు, తలుపులు).',
            ),
          },
          {
            domain: bi('Top View (T)', 'పై దృశ్యం (T)'),
            activity: bi(
              'What you see looking straight down from above (e.g., teacher sees the top of the bag; roof of a hut or bus from above).',
              'వస్తువును పై నుండి కిందకు చూస్తే కనిపించేది (ఉదా: టీచర్ బ్యాగ్ పై భాగం; ఇంటి పైకప్పు, బస్సు పై భాగం).',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('8.2 3D Shapes & Props', '8.2 3D ఆకారాలు & ధర్మాలు'),
      emoji: '🧊',
      card: {
        type: 'domain-map',
        title: bi(
          '8.2 Faces, Edges & Vertices of 3D Shapes (TB pp. 90–95)',
          '8.2 3D ఆకారాల ముఖాలు, అంచులు & శీర్షాలు (పేజీలు 90–95)',
        ),
        image: '/images/class3/maths/ma-u08-3d-shadows.webp',
        imageCaption: bi(
          '3D objects and their shadows (WB p. 44)',
          '3D వస్తువులు మరియు వాటి నీడలు (పేజీ 44)',
        ),
        rows: [
          {
            domain: bi('Definitions', 'నిర్వచనాలు'),
            activity: bi(
              'Face: flat or curved surface. Edge: line where 2 faces meet. Vertex (Corner): point where 2 or more edges meet.',
              'ముఖం: చదునైన లేదా వంపు తలం. అంచు: రెండు ముఖాలు కలిసే గీత. శీర్షం (మూల): రెండు లేదా అంతకంటే ఎక్కువ అంచులు కలిసే బిందువు.',
            ),
          },
          {
            domain: bi('Cube & Cuboid', 'ఘనం & దీర్ఘఘనం'),
            activity: bi(
              'Examples: dice (cube), brick, matchbox, cardboard box (cuboid). Properties: 6 flat faces, 12 edges, 8 vertices (corners).',
              'ఉదా: పాచిక (ఘనం), ఇటుక, అగ్గిపెట్టె, అట్టపెట్టె (దీర్ఘఘనం). ధర్మాలు: 6 చదునైన ముఖాలు, 12 అంచులు, 8 మూలలు (శీర్షాలు).',
            ),
          },
          {
            domain: bi('Cone', 'శంకువు'),
            activity: bi(
              'Examples: birthday/joker cap, ice-cream cone. Properties: 2 faces (1 flat + 1 curved), 1 edge, 1 vertex.',
              'ఉదా: పుట్టినరోజు టోపీ, ఐస్‌క్రీం కోన్. ధర్మాలు: 2 ముఖాలు (1 చదునైనది + 1 వంపు), 1 అంచు, 1 శీర్షం.',
            ),
          },
          {
            domain: bi('Cylinder', 'స్థూపం'),
            activity: bi(
              'Examples: battery cell, thread reel, gas cylinder, water bottle. Properties: 3 faces (2 flat + 1 curved), 2 edges, 0 vertices.',
              'ఉదా: బ్యాటరీ సెల్, దారం రీల్, గ్యాస్ సిలిండర్, నీళ్ల సీసా. ధర్మాలు: 3 ముఖాలు (2 చదునైనవి + 1 వంపు), 2 అంచులు, 0 శీర్షాలు.',
            ),
          },
          {
            domain: bi('Sphere', 'గోళం'),
            activity: bi(
              'Examples: football, orange, marble, globe. Properties: 1 curved face, 0 edges, 0 vertices.',
              'ఉదా: ఫుట్‌బాల్, నారింజ, గోళీ, గ్లోబ్. ధర్మాలు: 1 వంపు ముఖం, 0 అంచులు, 0 శీర్షాలు.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('8.3 2D Shapes & Shadows', '8.3 2D ఆకారాలు & నీడలు'),
      emoji: '🔷',
      card: {
        type: 'domain-map',
        title: bi(
          '8.3 Tracing 2D Shapes & Shadows (TB pp. 96–103)',
          '8.3 2D ఆకారాల ముద్రలు మరియు నీడలు (పేజీలు 96–103)',
        ),
        rows: [
          {
            domain: bi('Rectangle', 'దీర్ఘ చతురస్రం'),
            activity: bi(
              '4 sides, 4 corners; OPPOSITE sides are equal. Tracing a brick, toothpaste box, mobile phone or blackboard gives a rectangle.',
              '4 భుజాలు, 4 మూలలు; ఎదురెదురు భుజాలు సమానం. ఇటుక, టూత్‌పేస్ట్ పెట్టె, మొబైల్ ఫోన్ లేదా బ్లాక్‌బోర్డ్ అంచు గీస్తే దీర్ఘచతురస్రం వస్తుంది.',
            ),
          },
          {
            domain: bi('Square', 'చతురస్రం'),
            activity: bi(
              '4 sides, 4 corners; ALL 4 sides are equal! Examples: face of a dice, chessboard, carrom board.',
              '4 భుజాలు, 4 మూలలు; నాలుగు భుజాలూ సమానం! ఉదా: పాచిక ముఖం, చెస్ బోర్డు, క్యారమ్ బోర్డు.',
            ),
          },
          {
            domain: bi('Triangle', 'త్రిభుజం'),
            activity: bi(
              '3 sides, 3 corners. Examples: watermelon slice, samosa, shadow of a joker cap or ring pyramid.',
              '3 భుజాలు, 3 మూలలు. ఉదా: పుచ్చకాయ ముక్క, సమోసా, జోకర్ టోపీ లేదా పిరమిడ్ నీడ.',
            ),
          },
          {
            domain: bi('Circle', 'వృత్తం'),
            activity: bi(
              'Round shape with 0 straight sides and 0 corners. Tracing a bottle lid, coin or bangle gives a circle; football shadow is a circle.',
              'గుండ్రని ఆకారం — 0 నిటారు భుజాలు, 0 మూలలు. సీసా మూత, నాణెం, గాజుతో గీస్తే వృత్తం వస్తుంది; ఫుట్‌బాల్ నీడ వృత్తం.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('8.4 Symmetry (Stupa)', '8.4 సౌష్ఠవం (స్థూపం)'),
      emoji: '🏛️',
      card: {
        type: 'listen-story',
        title: bi(
          'Symmetry — Amaravati Stupa (TB pp. 104–109)',
          'సౌష్ఠవం — అమరావతి స్థూపం (పేజీలు 104–109)',
        ),
        image: '/images/class3/maths/ma-u08-stupa.webp',
        imageAlt: bi(
          'Symmetrical Amaravati Stupa illustration (TB p. 104)',
          'సౌష్ఠవ అమరావతి స్థూపం చిత్రం (పేజీ 104)',
        ),
        prompts: [
          bi(
            'The Amaravati Stupa in Andhra Pradesh (built during the Satavahana period) is famous for its beautiful symmetrical design.',
            'ఆంధ్రప్రదేశ్‌లోని అమరావతి స్థూపం (శాతవాహనుల కాలంలో నిర్మించబడింది) తన అందమైన సౌష్ఠవ ఆకృతికి ప్రసిద్ధి చెందింది.',
          ),
          bi(
            'Ravi drew half of the Stupa and used a mirror to show his sister Leela the complete symmetrical picture!',
            'రవి స్థూపంలోని సగ భాగాన్ని గీసి, అద్దం ద్వారా తన చెల్లి లీలకు పూర్తి సౌష్ఠవ చిత్రాన్ని చూపించాడు!',
          ),
        ],
        story: [
          bi(
            'A dotted line that divides a picture into two exact equal mirror halves is called a Line of Symmetry.',
            'ఒక చిత్రాన్ని రెండు సరిగ్గా సమాన ప్రతిబింబ సగాలుగా విభజించే చుక్కల గీతను సౌష్ఠవ రేఖ అంటారు.',
          ),
          bi(
            'Equal mirror halves: Letter A, letter B, kite, butterfly, open book, vertical glass, candy, shirt, shorts and cupboard.',
            'సమ భాగాల ఉదాహరణలు: A, B అక్షరాలు, గాలిపటం, సీతాకోకచిలుక, తెరిచిన పుస్తకం, గ్లాసు, చొక్కా, బీరువా.',
          ),
          bi(
            'Not equal halves: Horizontal line across a chair, top-to-bottom cut of a water bottle.',
            'సమానం కానివి: కుర్చీని అడ్డంగా కోస్తే, నీళ్ల సీసాను పై నుండి కిందకు అడ్డంగా విభజిస్తే సమ భాగాలు రావు.',
          ),
        ],
      },
    },
    {
      id: 'tb5',
      label: bi('Improve Your Learning', 'మీ అభ్యసనం మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 110–111)',
          'మీ అభ్యసనాన్ని మెరుగుపరచుకోండి (పేజీలు 110–111)',
        ),
        subtitle: bi(
          'Test views, 3D/2D shapes and symmetry!',
          'దృశ్యాలు, 3D/2D ఆకారాలు & సౌష్ఠవాన్ని సరిచూడండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'm8-c1',
            number: 1,
            prompt: bi(
              'Identify the 3D shape of a battery cell:',
              'బ్యాటరీ సెల్ యొక్క 3D ఆకారాన్ని గుర్తించండి:',
            ),
            options: [
              {label: bi('A) Cube', 'అ) ఘనం')},
              {label: bi('B) Cylinder', 'ఆ) స్థూపం')},
              {label: bi('C) Sphere', 'ఇ) గోళం')},
              {label: bi('D) Cuboid', 'ఈ) దీర్ఘఘనం')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm8-c2',
            number: 2,
            prompt: bi(
              'Which 3D shape has only 1 curved face, 0 edges, and 0 vertices?',
              'కేవలం 1 వంపు ముఖం, 0 అంచులు, 0 శీర్షాలు గల ఆకారం ఏది?',
            ),
            options: [
              {label: bi('Cube', 'ఘనం')},
              {label: bi('Cone', 'శంకువు')},
              {label: bi('Sphere', 'గోళం')},
              {label: bi('Cylinder', 'స్థూపం')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm8-c3',
            number: 3,
            prompt: bi(
              'By tracing a mobile phone, which 2D shape do we get?',
              'మొబైల్ ఫోన్ అంచు వెంబడి గీస్తే ఏ 2D ఆకారం వస్తుంది?',
            ),
            options: [
              {label: bi('Triangle', 'త్రిభుజం')},
              {label: bi('Circle', 'వృత్తం')},
              {label: bi('Rectangle', 'దీర్ఘచతురస్రం')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'm8-c4',
            number: 4,
            prompt: bi(
              'How many squares are in a 2×2 square grid (TB p. 110)?',
              '2×2 చతురస్రాల గ్రిడ్‌లో మొత్తం ఎన్ని చతురస్రాలు ఉన్నాయి (పేజీ 110)?',
            ),
            answer: bi(
              '5 squares (4 small squares + 1 big outer square).',
              '5 చతురస్రాలు (4 చిన్న చతురస్రాలు + 1 పెద్ద బయటి చతురస్రం).',
            ),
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
  title: bi('Measurements', 'కొలతలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Maths Magic (TB pp. 112–151)',
    'AP SCERT 3వ తరగతి · గణితంతో గమ్మత్తు (పాఠ్యపుస్తకం పేజీలు 112–151)',
  ),
  pages: 'TB pp. 112–151',
  focusBadge: 'Length · Weight · Capacity · Time',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('9.1 Length (m, cm, ft, in)', '9.1 పొడవు (మీ, సెం.మీ, అడుగులు)'),
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: bi(
          'Ramani’s Birthday — Measuring Length (TB pp. 112–121)',
          'రమణి పుట్టినరోజు — పొడవు కొలవడం (పేజీలు 112–121)',
        ),
        image: '/images/class3/maths/ma-u09-pencils.webp',
        imageCaption: bi(
          'Pencils on a cm ruler (WB p. 56): Red 10, Green 3, Orange 6, Brown 4, Blue 6 cm',
          'స్కేల్‌పై పెన్సిళ్లు (పేజీ 56): ఎరుపు 10, ఆకుపచ్చ 3, ఆరెంజ్ 6, గోధుమ 4, నీలం 6 సెం.మీ',
        ),
        rows: [
          {
            domain: bi('Why Standard Units?', 'ప్రామాణిక ప్రమాణాలు ఎందుకు?'),
            activity: bi(
              'A flower garland measured 4 cubits (seller), 7 cubits (Ramani), and 5 cubits (mother)! Handspans/cubits vary from person to person, so we need standard units.',
              'ఒక పూలమాల అమ్మేవాడికి 4 మూరలు, రమణికి 7 మూరలు, అమ్మకు 5 మూరలు వచ్చింది! మనిషి మనిషికి చేతి కొలతలు మారతాయి కాబట్టి ప్రామాణిక ప్రమాణాలు అవసరం.',
            ),
          },
          {
            domain: bi('Metre (m) & Centimetre (cm)', 'మీటరు (మీ) & సెంటీమీటరు (సెం.మీ)'),
            activity: bi(
              '1 m = 100 cm. Short form of centimetre is “cm”. Short objects (pen, chalk, pencil, matchstick) → cm ruler. Long objects (table, door, cloth, classroom) → metre tape. Cricket bat ≈ 1 m.',
              '1 మీ = 100 సెం.మీ. సెంటీమీటర్ సంక్షిప్త రూపం “సెం.మీ”. చిన్నవి (పెన్, చాక్, పెన్సిల్, అగ్గిపుల్ల) → సెం.మీ స్కేలు. పెద్దవి (బల్ల, తలుపు, బట్ట) → మీటరు టేప్.',
            ),
          },
          {
            domain: bi('Feet & Inches', 'అడుగులు & అంగుళాలు'),
            activity: bi(
              '1 foot = 12 inches. Used for shoe size (e.g., 6 inches) and height (e.g., 3 feet 8 inches).',
              '1 అడుగు = 12 అంగుళాలు. చెప్పుల సైజు మరియు మనిషి ఎత్తు కొలవడానికి ఉపయోగిస్తారు.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('9.1b Growth & 100m Race', '9.1b మొక్క & 100 మీ పరుగు'),
      emoji: '🌱',
      card: {
        type: 'domain-map',
        title: bi(
          'Measuring Growth, Shapes & Race Distances (WB W3–W4)',
          'మొక్క పెరుగుదల, భుజాలు & పరుగు పందెం దూరాలు (వర్క్‌బుక్ W3–W4)',
        ),
        image: '/images/class3/maths/ma-u09-race.webp',
        imageCaption: bi(
          '100 m running race positions (WB p. 60)',
          '100 మీటర్ల పరుగు పందెం స్థానాలు (పేజీ 60)',
        ),
        rows: [
          {
            domain: bi('Tomato Plant Growth (W3)', 'టమాటా మొక్క పెరుగుదల (W3)'),
            activity: bi(
              '1 week = 5 cm | 2 weeks = 15 cm | 2 months = 35 cm | 3 months = 45 cm. Growth from 1 week to 3 months = 45 − 5 = 40 cm!',
              '1 వారం = 5 సెం.మీ | 2 వారాలు = 15 సెం.మీ | 2 నెలలు = 35 సెం.మీ | 3 నెలలు = 45 సెం.మీ. పెరిగిన ఎత్తు = 45 − 5 = 40 సెం.మీ!',
            ),
          },
          {
            domain: bi('100 m Race (W4, p. 60)', '100 మీ పరుగు పందెం (W4, పేజీ 60)'),
            activity: bi(
              'Harika is 7 m from the finish line. Abdul is 5 m behind Harika (12 m from finish). Geetha is 10 m behind Harika (17 m from finish). Ravi is 9 m behind Abdul (14 m behind Harika; 21 m from finish).',
              'హారిక ముగింపు రేఖకు 7 మీ దూరంలో ఉంది. అబ్దుల్ హారికకు 5 మీ వెనుక (12 మీ). గీత హారికకు 10 మీ వెనుక (17 మీ). రవి అబ్దుల్‌కు 9 మీ వెనుక (హారికకు 14 మీ వెనుక; ముగింపు రేఖకు 21 మీ).',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('9.2 Weight (kg, g)', '9.2 బరువు (కి.గ్రా, గ్రా)'),
      emoji: '⚖️',
      card: {
        type: 'domain-map',
        title: bi(
          '9.2 Weight & Different Balances (TB pp. 122–129)',
          '9.2 బరువు & వివిధ త్రాసులు (పేజీలు 122–129)',
        ),
        rows: [
          {
            domain: bi('Standard Rule', 'ప్రామాణిక నియమం'),
            activity: bi(
              '1 kilogram (kg) = 1000 grams (g). Heavy things → kg (rice sack, sugar, watermelon, helmet). Light things → g (biscuit, soap, comb, dal 500g, pepper 200g, tea 100g, elachi 20g).',
              '1 కిలోగ్రాము (కి.గ్రా) = 1000 గ్రాములు (గ్రా). బరువైనవి → కి.గ్రా (ధాన్యం, పంచదార, పుచ్చకాయ). తేలికైనవి → గ్రా (బిస్కెట్, సబ్బు, దువ్వెన, పప్పు 500గ్రా, యాలకులు 20గ్రా).',
            ),
          },
          {
            domain: bi('Laddoo Ingredients (TB)', 'లడ్డూ పదార్థాలు (పాఠ్యపుస్తకం)'),
            activity: bi(
              'In kg: Besan flour 1 kg, Sugar 1 kg. In g: Elachi 10 g, Cashew 100 g, Kismis 100 g, Ghee 200 g.',
              'కి.గ్రా లో: శనగపిండి 1 కి.గ్రా, పంచదార 1 కి.గ్రా. గ్రా లో: యాలకులు 10 గ్రా, జీడిపప్పు 100 గ్రా, కిస్మిస్ 100 గ్రా, నెయ్యి 200 గ్రా.',
            ),
          },
          {
            domain: bi('Weighing Stones & Combos', 'తూనిక రాళ్లు & జతలు'),
            activity: bi(
              'Common stones: 50g, 100g, 200g, 500g, 1kg, 2kg, 5kg, 10kg. Using 1, 2, 5 kg stones: 8 kg = 5+2+1 | 7 kg = 5+2 | 3 kg = 2+1.',
              'సాధారణ రాళ్లు: 50గ్రా, 100గ్రా, 200గ్రా, 500గ్రా, 1కి.గ్రా, 2కి.గ్రా, 5కి.గ్రా, 10కి.గ్రా. 8 కి.గ్రా = 5+2+1 | 7 కి.గ్రా = 5+2 | 3 కి.గ్రా = 2+1.',
            ),
          },
          {
            domain: bi('Types of Balances', 'త్రాసుల రకాలు'),
            activity: bi(
              'Pan balance (vegetable/provision shops), spring balance (newspaper vendors), digital scale (malls, sweet shops, hospitals).',
              'సాధారణ త్రాసు (కూరగాయలు/కిరాణా), స్ప్రింగ్ త్రాసు (పేపర్ల బండి), డిజిటల్ త్రాసు (షాపింగ్ మాల్స్, స్వీట్ షాప్, ఆసుపత్రి).',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('9.3 Capacity (L & mL)', '9.3 సామర్థ్యం (లీ & మి.లీ)'),
      emoji: '🥤',
      card: {
        type: 'domain-map',
        title: bi(
          '9.3 Capacity — Litres & Millilitres (TB pp. 130–135)',
          '9.3 సామర్థ్యం — లీటర్లు & మిల్లీలీటర్లు (పేజీలు 130–135)',
        ),
        image: '/images/class3/maths/ma-u09-pots.webp',
        imageCaption: bi(
          'Pot A holds 12 L; Pot B holds twice as much = 24 L (WB p. 70)',
          'కుండ A లో 12 లీటర్లు; కుండ B దానికి రెట్టింపు = 24 లీటర్లు పడతాయి (పేజీ 70)',
        ),
        rows: [
          {
            domain: bi('Meaning & Standard Rule', 'అర్థం & ప్రామాణిక నియమం'),
            activity: bi(
              'The amount of liquid a vessel can hold is its Capacity. 1 Litre (L) = 1000 Millilitres (mL).',
              'ఒక పాత్రలో పట్టే ద్రవ పరిమాణాన్ని దాని సామర్థ్యం అంటారు. 1 లీటరు (లీ) = 1000 మిల్లీలీటర్లు (మి.లీ).',
            ),
          },
          {
            domain: bi('Large Liquids (Litres)', 'ఎక్కువ ద్రవాలు (లీటర్లు)'),
            activity: bi(
              'Water bottle ≈ 1 L | Water pot ≈ 5 L | Brass pot ≈ 15 L | Bucket ≈ 18–20 L | Water can = 20 L | Overhead tank ≈ 500 L.',
              'నీళ్ల సీసా ≈ 1 లీ | కుండ ≈ 5 లీ | బిందె ≈ 15 లీ | బకెట్ ≈ 18–20 లీ | వాటర్ క్యాన్ = 20 లీ | ఓవర్‌హెడ్ ట్యాంక్ ≈ 500 లీ.',
            ),
          },
          {
            domain: bi('Small Liquids (Millilitres)', 'తక్కువ ద్రవాలు (మిల్లీలీటర్లు)'),
            activity: bi(
              'Spoon ≈ 5 mL | Cup = 60 mL | Glass = 150 mL | Mug = 300 mL | Cough syrup, shampoo sachet, coconut oil bottle → mL.',
              'చెంచా ≈ 5 మి.లీ | కప్పు = 60 మి.లీ | గ్లాసు = 150 మి.లీ | మగ్ = 300 మి.లీ | దగ్గు మందు, షాంపూ ప్యాకెట్, కొబ్బరి నూనె → మి.లీ.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: bi('9.4 Calendar & Birth Cert.', '9.4 క్యాలెండర్ & జనన పత్రం'),
      emoji: '📅',
      card: {
        type: 'domain-map',
        title: bi(
          '9.4 Calendar & Birth Certificate (TB pp. 136–139)',
          '9.4 క్యాలెండర్ & జనన ధృవీకరణ పత్రం (పేజీలు 136–139)',
        ),
        image: '/images/class3/maths/ma-u09-cal2020.webp',
        imageCaption: bi(
          'August 2020 calendar reading practice (WB p. 74)',
          'ఆగస్టు 2020 క్యాలెండర్ చదవడం (పేజీ 74)',
        ),
        rows: [
          {
            domain: bi('Days, Months & Leap Year', 'రోజులు, నెలలు & లీప్ సంవత్సరం'),
            activity: bi(
              '7 days in a week. 12 months / 365 days in a normal year (366 in a leap year like 2020, when Feb has 29 days). 7 months have 31 days; 4 months have 30 days; Feb has 28 or 29.',
              'వారానికి 7 రోజులు. సంవత్సరానికి 12 నెలలు / 365 రోజులు (2020 వంటి లీప్ సంవత్సరంలో 366 రోజులు, ఫిబ్రవరికి 29 రోజులు). 7 నెలలకు 31 రోజులు; 4 నెలలకు 30 రోజులు; ఫిబ్రవరికి 28/29.',
            ),
          },
          {
            domain: bi('August 2020 Reading (W11)', 'ఆగస్టు 2020 పఠనం (W11)'),
            activity: bi(
              'Aug 1 = Saturday. Mondays = 3, 10, 17, 24, 31. Days occurring 5 times: Saturday, Sunday, Monday. Next day (Sept 1) = Tuesday!',
              'ఆగస్టు 1 = శనివారం. సోమవారాలు = 3, 10, 17, 24, 31. 5 సార్లు వచ్చేవి: శని, ఆది, సోమవారాలు. తర్వాతి రోజు (సెప్టెంబర్ 1) = మంగళవారం!',
            ),
          },
          {
            domain: bi('National Days & Birthdays', 'జాతీయ దినోత్సవాలు & జయంతి'),
            activity: bi(
              'Republic Day: 26 Jan | Science Day: 28 Feb | Independence Day: 15 Aug | Gandhi Jayanti: 2 Oct | Dr. A.P.J. Abdul Kalam: 15/10/1931 (11th President, age 94 in Oct 2025).',
              'గణతంత్ర దినోత్సవం: జనవరి 26 | సైన్స్ దినోత్సవం: ఫిబ్రవరి 28 | స్వాతంత్ర్య దినోత్సవం: ఆగస్టు 15 | గాంధీ జయంతి: అక్టోబర్ 2 | డా. ఎ.పి.జె. అబ్దుల్ కలాం: 15/10/1931.',
            ),
          },
          {
            domain: bi('Form-5 Birth Certificate', 'ఫారం-5 జనన ధృవీకరణ పత్రం'),
            activity: bi(
              'Official AP Govt record (Act 1969): Name, Sex, Date of Birth (DD/MM/YYYY), Place of Birth, Parents’ names, Addresses, Registration No., Authority signature.',
              'ఆంధ్రప్రదేశ్ ప్రభుత్వ అధికారిక పత్రం: పేరు, లింగం, పుట్టిన తేదీ, స్థలం, తల్లిదండ్రుల పేర్లు, చిరునామాలు, నమోదు సంఖ్య, అధికారి సంతకం.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb6',
      label: bi('9.5 Reading the Clock', '9.5 గడియారం చదవడం'),
      emoji: '🕒',
      card: {
        type: 'domain-map',
        title: bi(
          '9.5 Clock — Hours, Minutes & Seconds (TB pp. 140–147)',
          '9.5 గడియారం — గంటలు, నిమిషాలు & సెకన్లు (పేజీలు 140–147)',
        ),
        image: '/images/class3/maths/ma-u09-clocks.webp',
        imageCaption: bi(
          'Analog clock reading practice (WB p. 78)',
          'గడియారంలో సమయం చదవడం (పేజీ 78)',
        ),
        rows: [
          {
            domain: bi('Three Hands', 'మూడు ముళ్లు'),
            activity: bi(
              'Short hand = Hours. Long hand = Minutes. Thin fast hand = Seconds. 1 minute = 60 seconds | 1 hour = 60 minutes | 1 day = 24 hours.',
              'చిన్న ముల్లు = గంటలు. పెద్ద ముల్లు = నిమిషాలు. సన్నని ముల్లు = సెకన్లు. 1 నిమిషం = 60 సెకన్లు | 1 గంట = 60 నిమిషాలు | 1 రోజు = 24 గంటలు.',
            ),
          },
          {
            domain: bi('Hours to Minutes', 'గంటలను నిమిషాల్లోకి మార్చడం'),
            activity: bi(
              '1 hr = 60 min | 2 hr = 120 min | 3 hr = 180 min | 5 hr = 300 min | 10 hr = 600 min | 24 hr = 1440 min.',
              '1 గం = 60 ని | 2 గం = 120 ని | 3 గం = 180 ని | 5 గం = 300 ని | 10 గం = 600 ని | 24 గం = 1440 ని.',
            ),
          },
          {
            domain: bi('Counting Minutes by 5s', '5 ల లెక్కతో నిమిషాలు'),
            activity: bi(
              'Each big number equals 5 minutes! Minute hand at 2 = 10 min | at 3 = 15 min | at 4 = 20 min | at 6 = 30 min. Both hands on 12 = 12:00.',
              'ప్రతి పెద్ద సంఖ్య 5 నిమిషాలకు సమానం! నిమిషాల ముల్లు 2 వద్ద = 10 ని | 3 వద్ద = 15 ని | 4 వద్ద = 20 ని | 6 వద్ద = 30 ని. రెండు ముళ్లూ 12 పై ఉంటే = 12:00.',
            ),
          },
          {
            domain: bi('Important 12:30 Rule', 'ముఖ్యమైన 12:30 నియమం'),
            activity: bi(
              'At 12:30, the minute hand is at 6, and the hour hand moves HALFWAY between 12 and 1 (NOT straight on 12!).',
              '12:30 వద్ద నిమిషాల ముల్లు 6 పై ఉంటుంది; గంటల ముల్లు 12 మరియు 1 లకు సరిగ్గా మధ్యలో ఉంటుంది!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb7',
      label: bi('Exercise & IYL', 'అభ్యాసం & IYL'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Exercise-1 & Improve Your Learning (TB pp. 148–151)',
          'అభ్యాసం-1 మరియు మీ అభ్యసనాన్ని మెరుగుపరచుకోండి (పేజీలు 148–151)',
        ),
        subtitle: bi(
          'Check length, weight, capacity, dates and clocks!',
          'పొడవు, బరువు, సామర్థ్యం, తేదీలు & గడియారాన్ని సరిచూడండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'm9-c1',
            number: 1,
            prompt: bi(
              'A shopkeeper uses _____ to measure weights. (TB p. 150)',
              'దుకాణదారుడు బరువులు తూచడానికి _____ ఉపయోగిస్తాడు. (పేజీ 150)',
            ),
            options: [
              {label: bi('A) Clock', 'అ) గడియారం')},
              {label: bi('B) Measuring Tape', 'ఆ) టేప్')},
              {label: bi('C) Weighing Machine', 'ఇ) తూకం యంత్రం')},
              {label: bi('D) Ruler', 'ఈ) స్కేలు')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm9-c2',
            number: 2,
            prompt: bi(
              'A water can holds 15 litres. How many 500 mL bottles can be filled from it? (TB p. 150)',
              'ఒక నీటి క్యాన్‌లో 15 లీటర్ల నీరు పడుతుంది. దానితో 500 మి.లీ సీసాలు ఎన్ని నింపవచ్చు? (పేజీ 150)',
            ),
            options: [{label: 'A) 32'}, {label: 'B) 34'}, {label: 'C) 30'}, {label: 'D) 36'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'm9-c3',
            number: 3,
            prompt: bi(
              'School prayer starts at 9:00 AM and lasts 15 minutes. What time does it end? (TB p. 150)',
              'పాఠశాల ప్రార్థన ఉదయం 9:00 కు ప్రారంభమై 15 నిమిషాలు జరుగుతుంది. ఎప్పుడు ముగుస్తుంది?',
            ),
            options: [{label: 'A) 9:05'}, {label: 'B) 9:15'}, {label: 'C) 9:30'}, {label: 'D) 9:45'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'm9-c4',
            number: 4,
            prompt: bi(
              '1 kg cotton vs 1000 g rice — which is heavier?',
              '1 కి.గ్రా దూది మరియు 1000 గ్రా బియ్యం — ఏది ఎక్కువ బరువు?',
            ),
            options: [
              {label: bi('A) 1 kg cotton', 'అ) 1 కి.గ్రా దూది')},
              {label: bi('B) 1000 g rice', 'ఆ) 1000 గ్రా బియ్యం')},
              {label: bi('C) Both are equal weight!', 'ఇ) రెండూ సమాన బరువు!')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'm9-c5',
            number: 5,
            prompt: bi(
              'Quick Checks (pp. 148–151): 200 cm = ? m | 950 cm ribbon → how many 1 m ribbons? | 3 hours = ? min | Independence Day (DD/MM/YYYY) | 100 cm shelf = ? m',
              'త్వరిత ప్రశ్నలు (పేజీలు 148–151): 200 సెం.మీ = ? మీ | 950 సెం.మీ రిబ్బన్‌లో ఎన్ని 1 మీ రిబ్బన్లు? | 3 గంటలు = ? ని | స్వాతంత్ర్య దినోత్సవం | 100 సెం.మీ అర = ? మీ',
            ),
            answer: bi(
              '2 m | 9 full ribbons (50 cm left) | 180 minutes | 15/08/1947 | 1 m. (Note: p. 148 EN Q3 uses 50 L → 100 packets of 500 mL; TE Q3 uses 10 L → 20 packets.)',
              '2 మీ | 9 పూర్తి రిబ్బన్లు (50 సెం.మీ మిగులు) | 180 నిమిషాలు | 15/08/1947 | 1 మీ. (గమనిక: పేజీ 148 EN Q3 లో 50 లీ → 100 ప్యాకెట్లు; TE Q3 లో 10 లీ → 20 ప్యాకెట్లు.)',
            ),
          },
        ],
      },
    },
  ],
};
