import type {UnitLesson} from '../../types/curriculum';

export const evsLesson07: UnitLesson = {
  id: 'evs-c3-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Shelters for All · నివాసాలు',
  subtitle: 'Types of houses, animal shelters and keeping homes clean',
  month: 'November',
  pages: 'TB pp. 131–150 · WB pp. 59–74',
  focusBadge: 'Houses · Animal Homes',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Animal Homes',
      emoji: '🏡',
      block: {
        type: 'match',
        title: 'Match Animal & Shelter (జంతువు – నివాసం)',
        instruction: 'Connect each animal to its home.',
        pairs: [
          {id: 'a1', left: 'Bird (పక్షి)', right: 'Nest (గూడు)', leftEmoji: '🐦'},
          {id: 'a2', left: 'Bee (తేనెటీగ)', right: 'Hive (తేనెపట్టు)', leftEmoji: '🐝'},
          {id: 'a3', left: 'Dog (కుక్క)', right: 'Kennel (కుక్క ఇల్లు)', leftEmoji: '🐶'},
          {id: 'a4', left: 'Cow (ఆవు)', right: 'Shed (గోశాల / పాక)', leftEmoji: '🐄'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Types of Houses',
      emoji: '🏘️',
      block: {
        type: 'sort',
        title: 'Kutcha vs Pucca House Materials',
        instruction: 'Sort building materials into the right group.',
        buckets: [
          {id: 'k', label: 'Kutcha House (తాత్కాలిక ఇల్లు)'},
          {id: 'p', label: 'Pucca House (శాశ్వత ఇల్లు)'},
        ],
        items: [
          {id: 'm1', label: 'Mud & Straw (మట్టి & గడ్డి)', bucketId: 'k', emoji: '🌾'},
          {id: 'm2', label: 'Bricks & Cement (ఇటుకలు & సిమెంట్)', bucketId: 'p', emoji: '🧱'},
          {id: 'm3', label: 'Bamboo & Leaves (వెదురు & ఆకులు)', bucketId: 'k', emoji: '🎋'},
          {id: 'm4', label: 'Iron Rods & Sand (ఇనుము & ఇసుక)', bucketId: 'p', emoji: '🏗️'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Shelters Quiz',
        questions: [
          {id: 'q1', prompt: 'Why do we need a house?', options: ['To protect from rain, heat & cold', 'Only for TV', 'To waste water'], correctIndex: 0},
          {id: 'q2', prompt: 'Where does a lion live?', options: ['Nest', 'Den (గుహ)', 'Hive'], correctIndex: 1},
        ],
      },
    },
  ],
};

export const evsLesson08: UnitLesson = {
  id: 'evs-c3-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: 'Means of Transport · ప్రయాణ సాధనాలు',
  subtitle: 'Land, water and air transport plus road safety rules',
  month: 'December',
  pages: 'TB pp. 151–170 · WB pp. 75–90',
  focusBadge: 'Travel · Road Safety',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Transport',
      emoji: '🚌',
      block: {
        type: 'sort',
        title: 'Sort Land, Water & Air Transport',
        instruction: 'Place each vehicle in its travel mode.',
        buckets: [
          {id: 'land', label: '🛣️ Land (భూమార్గం)'},
          {id: 'water', label: '🌊 Water (జలమార్గం)'},
          {id: 'air', label: '☁️ Air (వాయుమార్గం)'},
        ],
        items: [
          {id: 'v1', label: 'Bus (బస్సు)', bucketId: 'land', emoji: '🚌'},
          {id: 'v2', label: 'Ship (ఓడ)', bucketId: 'water', emoji: '🚢'},
          {id: 'v3', label: 'Aeroplane (విమానం)', bucketId: 'air', emoji: '✈️'},
          {id: 'v4', label: 'Train (రైలు)', bucketId: 'land', emoji: '🚆'},
          {id: 'v5', label: 'Boat (పడవ)', bucketId: 'water', emoji: '⛵'},
          {id: 'v6', label: 'Helicopter (హెలికాప్టర్)', bucketId: 'air', emoji: '🚁'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '🚦',
      block: {
        type: 'quiz',
        title: 'Transport & Safety Quiz',
        questions: [
          {id: 'q1', prompt: 'What does a RED traffic light mean?', options: ['Go', 'Wait', 'Stop (ఆగండి)'], correctIndex: 2},
          {id: 'q2', prompt: 'Which is the FASTEST means of transport?', options: ['Bullock cart', 'Bicycle', 'Aeroplane'], correctIndex: 2},
        ],
      },
    },
  ],
};

export const evsLesson09: UnitLesson = {
  id: 'evs-c3-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Communication · సమాచార మార్గాలు',
  subtitle: 'Sharing news through letters, phones, radio and television',
  month: 'January',
  pages: 'TB pp. 171–190 · WB pp. 91–104',
  focusBadge: 'Letters · Phones · TV',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Match Tools',
      emoji: '📱',
      block: {
        type: 'match',
        title: 'Communication Tools & Uses',
        instruction: 'Match each tool to how we use it.',
        pairs: [
          {id: 'c1', left: 'Telephone', right: 'Talk to people far away', leftEmoji: '📞'},
          {id: 'c2', left: 'Letter', right: 'Send written messages by post', leftEmoji: '✉️'},
          {id: 'c3', left: 'Television', right: 'Watch and listen to news', leftEmoji: '📺'},
          {id: 'c4', left: 'Radio', right: 'Listen to songs & news', leftEmoji: '📻'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Communication Quiz',
        questions: [
          {id: 'q1', prompt: 'Who brings letters to our house?', options: ['Postman', 'Doctor', 'Pilot'], correctIndex: 0},
          {id: 'q2', prompt: 'Which device lets us talk and see a video call?', options: ['Smartphone', 'Postcard', 'Whistle'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson10: UnitLesson = {
  id: 'evs-c3-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: 'People Who Help Us · మనకు సహాయపడేవారు',
  subtitle: 'Community helpers, professions and respect for all work',
  month: 'February',
  pages: 'TB pp. 191–210 · WB pp. 105–118',
  focusBadge: 'Helpers · Tools',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Helpers & Tools',
      emoji: '🧑‍⚕️',
      block: {
        type: 'match',
        title: 'Match Helper & Tool',
        instruction: 'Match each worker with the tool they use.',
        pairs: [
          {id: 'h1', left: 'Doctor (వైద్యుడు)', right: 'Stethoscope', leftEmoji: '👨‍⚕️'},
          {id: 'h2', left: 'Teacher (ఉపాధ్యాయుడు)', right: 'Chalk & Board', leftEmoji: '👩‍🏫'},
          {id: 'h3', left: 'Farmer (రైతు)', right: 'Plough (నాగలి)', leftEmoji: '👨‍🌾'},
          {id: 'h4', left: 'Carpenter (వడ్రంగి)', right: 'Hammer & Saw', leftEmoji: '🔨'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Community Helpers Quiz',
        questions: [
          {id: 'q1', prompt: 'Who grows food crops for all of us?', options: ['Farmer', 'Driver', 'Tailor'], correctIndex: 0},
          {id: 'q2', prompt: 'Which emergency number helps children in India?', options: ['1098 (Childline)', '2222', '5555'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const evsLesson11: UnitLesson = {
  id: 'evs-c3-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: 'This is the Way · దిక్కులు & దారులు',
  subtitle: 'East, West, North, South and reading simple neighbourhood maps',
  month: 'March',
  pages: 'TB pp. 211–228 · WB pp. 119–132',
  focusBadge: 'Directions · Maps',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Directions',
      emoji: '🧭',
      block: {
        type: 'info-cards',
        title: 'The Four Main Directions (నాలుగు దిక్కులు)',
        cards: [
          {title: 'East (తూర్పు)', subtitle: 'The Sun rises in the East', emoji: '🌅', speak: 'East. The sun rises in the East.'},
          {title: 'West (పడమర)', subtitle: 'The Sun sets in the West', emoji: '🌇', speak: 'West. The sun sets in the West.'},
          {title: 'North (ఉత్తరం)', subtitle: 'Faces North on your left when looking East', emoji: '⬆️', speak: 'North.'},
          {title: 'South (దక్షిణం)', subtitle: 'Faces South on your right when looking East', emoji: '⬇️', speak: 'South.'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Directions Quiz',
        questions: [
          {id: 'q1', prompt: 'In which direction does the Sun rise?', options: ['East (తూర్పు)', 'West', 'North', 'South'], correctIndex: 0},
          {id: 'q2', prompt: 'When you stand facing the rising Sun, which direction is behind you?', options: ['West (పడమర)', 'North', 'South'], correctIndex: 0},
        ],
      },
    },
  ],
};
