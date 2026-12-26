import type {UnitLesson} from '../../types/curriculum';

export const evsLesson07: UnitLesson = {
  id: 'evs-c3-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Shelters · నివాసాలు',
  subtitle: 'Kutcha/Pucca houses, climates, builders & animal homes (TB pp. 154–181)',
  month: 'November',
  pages: 'TB pp. 154–181',
  focusBadge: 'Houses · Climates · Animal Homes',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Animal Homes',
      emoji: '🏡',
      block: {
        type: 'match',
        title: 'Match Animal, Bird & Insect Homes (TB pp. 170–175)',
        instruction: 'Connect each living being to its shelter.',
        pairs: [
          {id: 'a1', left: 'Horse (గుర్రం)', right: 'Stable (గుర్రపుశాల)'},
          {id: 'a2', left: 'Dog (కుక్క)', right: 'Kennel (కెనెల్)'},
          {id: 'a3', left: 'Rabbit (కుందేలు)', right: 'Burrow (కలుగు/బొరియ)'},
          {id: 'a4', left: 'Hen (కోడి)', right: 'Coop (కోళ్ల గూడు)'},
          {id: 'a5', left: 'Honeybee (తేనెటీగ)', right: 'Beehive (తేనెతుట్టె)'},
          {id: 'a6', left: 'Ant (చీమ)', right: 'Anthill (చీమలపుట్ట)'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Kutcha vs Pucca',
      emoji: '🏘️',
      block: {
        type: 'sort',
        title: 'Sort House Materials & Examples (TB p. 158)',
        instruction: 'Place each item under Kutcha House or Pucca House.',
        buckets: [
          {id: 'k', label: 'Kutcha House (కచ్చా ఇల్లు)'},
          {id: 'p', label: 'Pucca House (పక్కా ఇల్లు)'},
        ],
        items: [
          {id: 'm1', label: 'Mud & Straw', bucketId: 'k'},
          {id: 'm2', label: 'Bamboo & Leaves', bucketId: 'k'},
          {id: 'm3', label: 'Hut / Mud house', bucketId: 'k'},
          {id: 'm4', label: 'Bricks & Cement', bucketId: 'p'},
          {id: 'm5', label: 'Sand & Iron', bucketId: 'p'},
          {id: 'm6', label: 'Apartment / Slab house', bucketId: 'p'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Shelters Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Shelters Check (TB pp. 154–181)',
        questions: [
          {id: 'q1', prompt: 'Where are igloos made of snow blocks built?', options: ['Desert regions', 'Polar / very cold regions', 'Heavy rain regions'], correctIndex: 1},
          {id: 'q2', prompt: 'Which state/country uses wooden houses to withstand earthquakes?', options: ['Japan', 'Antarctica', 'Sahara'], correctIndex: 0},
          {id: 'q3', prompt: 'Why are houses in Kerala and Assam built with sloping roofs?', options: ['To collect sand', 'To let rainwater flow down easily', 'To trap snow'], correctIndex: 1},
          {id: 'q4', prompt: 'Who draws the plan/design of a house?', options: ['Architect', 'Plumber', 'Painter'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson08: UnitLesson = {
  id: 'evs-c3-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: 'Means of Transport · రవాణా సాధనాలు',
  subtitle: 'Road, rail, air, water transport & traffic rules (TB pp. 182–203)',
  month: 'December',
  pages: 'TB pp. 182–203',
  focusBadge: 'Travel · Traffic Rules · AP Ports',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Transport',
      emoji: '🚌',
      block: {
        type: 'sort',
        title: 'Classify Road, Rail, Water & Air Transport (TB pp. 184–199)',
        instruction: 'Place each vehicle in its travel mode.',
        buckets: [
          {id: 'road', label: 'Road (రోడ్డు)'},
          {id: 'rail', label: 'Rail (రైలు)'},
          {id: 'water', label: 'Water (జల)'},
          {id: 'air', label: 'Air (వాయు)'},
        ],
        items: [
          {id: 'v1', label: 'Bus / Auto / Tractor', bucketId: 'road'},
          {id: 'v2', label: 'Bullock cart', bucketId: 'road'},
          {id: 'v3', label: 'Vande Bharat', bucketId: 'rail'},
          {id: 'v4', label: 'Goods train', bucketId: 'rail'},
          {id: 'v5', label: 'Ship / Boat', bucketId: 'water'},
          {id: 'v6', label: 'Aeroplane / Helicopter', bucketId: 'air'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Match Signals & Facts',
      emoji: '🚦',
      block: {
        type: 'match',
        title: 'Traffic Signals & AP Transport Facts',
        instruction: 'Connect each item to its exact meaning.',
        pairs: [
          {id: 't1', left: 'Red light', right: 'Stop and wait'},
          {id: 't2', left: 'Yellow light', right: 'Wait / Get ready'},
          {id: 't3', left: 'Green light', right: 'Go carefully'},
          {id: 't4', left: 'Ambulance (108)', right: 'Takes sick/injured to hospital'},
          {id: 't5', left: 'Wright brothers (1903)', right: 'Invented the aeroplane'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Transport Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Means of Transport Quiz (TB pp. 182–203)',
        questions: [
          {id: 'q1', prompt: 'Which is the biggest bus stand in Andhra Pradesh?', options: ['Pandit Nehru Bus Station, Vijayawada', 'Kurnool Bus Stand', 'Kakinada Bus Stand'], correctIndex: 0},
          {id: 'q2', prompt: 'Which train travels the longest distance (~4,200 km) in India?', options: ['Metro train', 'Vivek Express', 'Local train'], correctIndex: 1},
          {id: 'q3', prompt: 'How many airports are in Andhra Pradesh (TB p. 196)?', options: ['3', '4', '6', '8'], correctIndex: 2},
          {id: 'q4', prompt: 'Which vehicles help reduce air pollution?', options: ['Electric & CNG vehicles', 'Coal engines', 'Old diesel trucks'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson09: UnitLesson = {
  id: 'evs-c3-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Ways We Communicate · సమాచార మార్గాలు',
  subtitle: 'Olden vs modern tools, phone journey & visual/auditory signals (TB pp. 204–219)',
  month: 'Dec–Jan',
  pages: 'TB pp. 204–219',
  focusBadge: 'Past vs Modern · Visual/Auditory',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Old vs Modern',
      emoji: '📯',
      block: {
        type: 'sort',
        title: 'Olden-day vs Modern Communication (TB p. 210)',
        instruction: 'Sort the textbook words into Olden-day or Modern-day communication.',
        buckets: [
          {id: 'old', label: 'Olden-day'},
          {id: 'mod', label: 'Modern-day'},
        ],
        items: [
          {id: 'c1', label: 'Drums (డప్పులు)', bucketId: 'old'},
          {id: 'c2', label: 'Face-to-face', bucketId: 'old'},
          {id: 'c3', label: 'Smoke signals', bucketId: 'old'},
          {id: 'c4', label: 'Social media', bucketId: 'mod'},
          {id: 'c5', label: 'Zoom & emojis', bucketId: 'mod'},
          {id: 'c6', label: 'Television & smartphones', bucketId: 'mod'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Visual vs Auditory',
      emoji: '🔔',
      block: {
        type: 'sort',
        title: 'Visual vs Auditory Communication (TB p. 216)',
        instruction: 'Sort each example by whether we SEE it or HEAR it.',
        buckets: [
          {id: 'vis', label: 'Visual (దృశ్య)'},
          {id: 'aud', label: 'Auditory (శ్రవణ)'},
        ],
        items: [
          {id: 'va1', label: 'Traffic signal lights', bucketId: 'vis'},
          {id: 'va2', label: 'Smiley / sad emoji', bucketId: 'vis'},
          {id: 'va3', label: 'Waving hand hello', bucketId: 'vis'},
          {id: 'va4', label: 'School bell ringing', bucketId: 'aud'},
          {id: 'va5', label: 'Talking on phone', bucketId: 'aud'},
          {id: 'va6', label: 'Calling a friend’s name', bucketId: 'aud'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Communication Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Communication Quiz (TB pp. 204–219)',
        questions: [
          {id: 'q1', prompt: 'Who invented the telephone in 1876?', options: ['Wright brothers', 'Alexander Graham Bell', 'Thomas Edison'], correctIndex: 1},
          {id: 'q2', prompt: 'Which is a SAFE practice when using phones or the internet?', options: ['Share passwords with strangers', 'Do not share personal info with strangers', 'Talk to unknown callers alone'], correctIndex: 1},
          {id: 'q3', prompt: 'Why do farmers keep scarecrows in fields?', options: ['To communicate warnings and keep birds away', 'To play games', 'To cook food'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson10: UnitLesson = {
  id: 'evs-c3-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: 'Games We Play · మనం ఆడే ఆటలు',
  subtitle: 'Indoor, outdoor & traditional games, sports champions & team spirit (TB pp. 220–241)',
  month: 'February',
  pages: 'TB pp. 220–241',
  focusBadge: 'Indoor/Outdoor · Traditional',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Indoor vs Outdoor',
      emoji: '🏏',
      block: {
        type: 'sort',
        title: 'Sort Indoor & Outdoor Games (TB p. 228)',
        instruction: 'Classify each game into Indoor or Outdoor.',
        buckets: [
          {id: 'in', label: 'Indoor (ఇంటిలో)'},
          {id: 'out', label: 'Outdoor (బయట)'},
        ],
        items: [
          {id: 'g1', label: 'Chess (చదరంగం)', bucketId: 'in'},
          {id: 'g2', label: 'Carroms (క్యారమ్స్)', bucketId: 'in'},
          {id: 'g3', label: 'Snakes & Ladders', bucketId: 'in'},
          {id: 'g4', label: 'Kabaddi (కబడ్డీ)', bucketId: 'out'},
          {id: 'g5', label: 'Cricket (క్రికెట్)', bucketId: 'out'},
          {id: 'g6', label: 'Football (ఫుట్‌బాల్)', bucketId: 'out'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Match Champions',
      emoji: '🏅',
      block: {
        type: 'match',
        title: 'Match Indian Sports Champions (TB pp. 232–234)',
        instruction: 'Connect each champion to their sport.',
        pairs: [
          {id: 's1', left: 'P.V. Sindhu', right: 'Badminton'},
          {id: 's2', left: 'Gukesh Dommaraju', right: 'Chess'},
          {id: 's3', left: 'Smriti Mandhana', right: 'Cricket'},
          {id: 's4', left: 'Neeraj Chopra', right: 'Javelin Throw'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Games Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Games We Play Quiz (TB pp. 220–241)',
        questions: [
          {id: 'q1', prompt: 'How many players are in each Kabaddi team?', options: ['5', '6', '7', '11'], correctIndex: 2},
          {id: 'q2', prompt: 'Which traditional stick martial art is popular in AP & Telangana?', options: ['Karra Saamu', 'Ice skating', 'Surfing'], correctIndex: 0},
          {id: 'q3', prompt: 'In Tennikoit (ring tennis), how many points win the game?', options: ['11', '15', '21', '25'], correctIndex: 2},
          {id: 'q4', prompt: 'Which international games promote friendship among countries?', options: ['Olympics', 'School test', 'Gully cricket'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson11: UnitLesson = {
  id: 'evs-c3-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: 'Finding Our Way · దారి తెలుసుకుందాం',
  subtitle: 'Directions, corners, landmarks, map symbols, compass & GPS (TB pp. 242–257)',
  month: 'Feb–Mar',
  pages: 'TB pp. 242–257',
  focusBadge: 'Directions · Corners · Maps',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Directions & Corners',
      emoji: '🧭',
      block: {
        type: 'match',
        title: 'Match Two Directions to Their Corner (TB p. 248)',
        instruction: 'Connect each pair of directions to its corner name.',
        pairs: [
          {id: 'd1', left: 'North & East', right: 'North-East (ఈశాన్యం)'},
          {id: 'd2', left: 'South & East', right: 'South-East (ఆగ్నేయం)'},
          {id: 'd3', left: 'South & West', right: 'South-West (నైరుతి)'},
          {id: 'd4', left: 'North & West', right: 'North-West (వాయువ్యం)'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Directions Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Finding Our Way Quiz (TB pp. 242–257)',
        questions: [
          {id: 'q1', prompt: 'If you stand facing the rising Sun (East), what is on your LEFT?', options: ['North (ఉత్తరం)', 'South (దక్షిణం)', 'West (పడమర)'], correctIndex: 0},
          {id: 'q2', prompt: 'If you stand facing the rising Sun (East), what is on your RIGHT?', options: ['North', 'South (దక్షిణం)', 'West'], correctIndex: 1},
          {id: 'q3', prompt: 'Which tool always points North to help us find directions?', options: ['Ruler', 'Compass (దిక్సూచి)', 'Thermometer'], correctIndex: 1},
          {id: 'q4', prompt: 'What does GPS stand for?', options: ['Global Positioning System', 'General Post Service', 'Green Park School'], correctIndex: 0},
        ],
      },
    },
  ],
};
